import {
    PDFDocument,
    rgb,
    type PDFForm,
    type PDFPage,
} from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import { isValidElement, type ReactNode } from "react";
import { MOTIVATION_OPTIONS, type SavedCharacter } from "./characters";
import type { JobClassData } from "./job-classes/types";
import { resolveClassUpgrade } from "./job-classes/upgrades";

const PAGE_WIDTH = 612;
const PAGE_HEIGHT = 792;
const MARGIN = 32;
const BLACK = rgb(0, 0, 0);
const DARK = rgb(0.16, 0.16, 0.16);
const LIGHT_GRAY = rgb(0.97, 0.97, 0.97);
const MID_GRAY = rgb(0.9, 0.9, 0.9);

type PdfFieldContext = {
    form: PDFForm;
    page: PDFPage;
    font: Awaited<ReturnType<PDFDocument["embedFont"]>>;
    boldFont: Awaited<ReturnType<PDFDocument["embedFont"]>>;
    serifFont: Awaited<ReturnType<PDFDocument["embedFont"]>>;
    serifBoldFont: Awaited<ReturnType<PDFDocument["embedFont"]>>;
};

function textField(
    context: PdfFieldContext,
    name: string,
    value: string,
    x: number,
    y: number,
    width: number,
    height: number,
    options: { multiline?: boolean; fontSize?: number } = {},
) {
    const field = context.form.createTextField(name);
    const fontSize = options.fontSize ?? 9;
    const fieldFont = context.form.getDefaultFont();
    field.acroField.setDefaultAppearance(`/Helv ${fontSize} Tf 0 g`);
    field.setFontSize(fontSize);
    if (options.multiline) field.enableMultiline();
    field.addToPage(context.page, {
        x,
        y,
        width,
        height,
        borderWidth: 0.75,
        borderColor: BLACK,
        backgroundColor: LIGHT_GRAY,
    });
    field.defaultUpdateAppearances(fieldFont);
    field.setText(value);
}

function drawLabel(context: PdfFieldContext, value: string, x: number, y: number) {
    context.page.drawText(value.toUpperCase(), {
        x,
        y,
        size: 7.5,
        font: context.boldFont,
        color: DARK,
    });
}

function drawSection(
    context: PdfFieldContext,
    value: string,
    x: number,
    y: number,
    width: number,
) {
    context.page.drawRectangle({
        x,
        y: y - 8,
        width,
        height: 24,
        color: MID_GRAY,
        borderColor: BLACK,
        borderWidth: 0.75,
    });
    context.page.drawText(value, {
        x: x + 7,
        y: y - 1,
        size: 12,
        font: context.serifBoldFont,
        color: BLACK,
    });
}

function drawStaticText(
    context: PdfFieldContext,
    value: string,
    x: number,
    y: number,
    width: number,
    options: { size?: number; italic?: boolean; maxLines?: number } = {},
) {
    const text = value.replace(/\s+/g, " ").trim();
    context.page.drawText(text, {
        x,
        y,
        size: options.size ?? 9,
        font: options.italic ? context.serifFont : context.font,
        color: DARK,
        maxWidth: width,
        lineHeight: (options.size ?? 9) * 1.25,
    });
}

function drawFeatureCard(
    context: PdfFieldContext,
    name: string,
    value: string,
    x: number,
    y: number,
    width: number,
    height: number,
    kind: "Item" | "Passive",
) {
    context.page.drawRectangle({
        x,
        y: y - 3,
        width,
        height: 15,
        color: MID_GRAY,
        borderColor: BLACK,
        borderWidth: 0.75,
    });
    context.page.drawText(kind.toUpperCase(), {
        x: x + 5,
        y: y + 1,
        size: 6.5,
        font: context.boldFont,
        color: BLACK,
    });
    textField(context, name, value, x, y - height + 12, width, height - 12, {
        multiline: true,
        fontSize: 8,
    });
}

async function loadSvgAsPng(path: string, width: number, height: number) {
    const response = await fetch(path);
    if (!response.ok) {
        throw new Error(`Could not load PDF logo (${response.status}).`);
    }
    const source = URL.createObjectURL(new Blob([await response.text()], { type: "image/svg+xml" }));
    try {
        const image = new Image();
        image.src = source;
        await image.decode();
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Could not create PDF logo canvas.");
        context.drawImage(image, 0, 0, width, height);
        const blob = await new Promise<Blob>((resolve, reject) => {
            canvas.toBlob(
                (value) => value ? resolve(value) : reject(new Error("Could not render PDF logo.")),
                "image/png",
            );
        });
        return blob.arrayBuffer();
    } finally {
        URL.revokeObjectURL(source);
    }
}

function nodeToText(node: ReactNode): string {
    if (typeof node === "string" || typeof node === "number") return String(node);
    if (Array.isArray(node)) return node.map(nodeToText).join(" ");
    if (!isValidElement<{ children?: ReactNode }>(node)) return "";
    if (node.props.children !== undefined) return nodeToText(node.props.children);

    const componentName =
        typeof node.type === "function" || typeof node.type === "object"
            ? "name" in node.type
                ? String(node.type.name)
                : ""
            : "";
    if (componentName === "Dycen" || componentName === "MV" || componentName === "Star") {
        return componentName;
    }
    return "";
}

export async function createCharacterPdf(
    character: SavedCharacter,
    classData: JobClassData,
    portraitPath: string,
) {
    const document = await PDFDocument.create();
    document.registerFontkit(fontkit);
    const [
        atkinsonRegularBytes,
        atkinsonBoldBytes,
        bitterRegularBytes,
        bitterBoldBytes,
    ] = await Promise.all(
        [
            "/fonts/atkinson-regular.woff2",
            "/fonts/atkinson-bold.woff2",
            "/fonts/bitter-regular.woff2",
            "/fonts/bitter-bold.woff2",
        ].map(async (fontPath) => {
            const response = await fetch(fontPath);
            if (!response.ok) {
                throw new Error(`Could not load PDF font (${response.status}).`);
            }
            return response.arrayBuffer();
        }),
    );
    const font = await document.embedFont(atkinsonRegularBytes);
    const boldFont = await document.embedFont(atkinsonBoldBytes);
    const serifFont = await document.embedFont(bitterRegularBytes);
    const serifBoldFont = await document.embedFont(bitterBoldBytes);
    const form = document.getForm();
    const createContext = (page: PDFPage): PdfFieldContext => ({
        form,
        page,
        font,
        boldFont,
        serifFont,
        serifBoldFont,
    });

    const firstPage = document.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    const first = createContext(firstPage);

    const logoBytes = await loadSvgAsPng("/logos/raidwingslogo_blue.svg", 360, 131);
    const logo = await document.embedPng(logoBytes);
    firstPage.drawImage(logo, {
        x: MARGIN,
        y: 740,
        width: 138,
        height: 50,
    });
    firstPage.drawText("CHARACTER SHEET", {
        x: 405,
        y: 757,
        size: 9,
        font: boldFont,
        color: DARK,
    });
    firstPage.drawLine({
        start: { x: MARGIN, y: 744 },
        end: { x: PAGE_WIDTH - MARGIN, y: 744 },
        thickness: 1.2,
        color: BLACK,
    });

    const portraitResponse = await fetch(portraitPath);
    if (!portraitResponse.ok) {
        throw new Error(`Could not load character portrait (${portraitResponse.status}).`);
    }
    const portrait = await document.embedPng(await portraitResponse.arrayBuffer());
    firstPage.drawRectangle({
        x: MARGIN,
        y: 552,
        width: 180,
        height: 174,
        color: LIGHT_GRAY,
        borderColor: BLACK,
        borderWidth: 1,
    });
    firstPage.drawImage(portrait, {
        x: MARGIN + 8,
        y: 560,
        width: 164,
        height: 164,
    });

    const infoX = 228;
    const infoWidth = 352;
    drawLabel(first, "Character Name", infoX, 716);
    textField(first, "character_name", character.name, infoX, 685, infoWidth, 25, {
        fontSize: 14,
    });
    drawLabel(first, "Wingkin", infoX, 671);
    textField(first, "wingkin", character.wingkin, infoX, 643, 168, 22);
    drawLabel(first, "Job Class", 404, 671);
    textField(first, "job_class", character.jobClass, 404, 643, 176, 22);
    drawLabel(first, "Motivation", infoX, 629);
    textField(first, "motivation", character.motivation, infoX, 601, 352, 22);

    const statX = infoX;
    const statWidth = 78;
    [
        ["HP", "hp", String(character.currentHp ?? classData.stats.hp)],
        ["Max HP", "max_hp", String(classData.stats.hp)],
        ["MV", "mv", String(character.currentMv ?? classData.stats.mv)],
        ["Crystals", "crystals", String(character.crystals)],
    ].forEach(([fieldLabel, fieldName, value], index) => {
        const x = statX + index * 91;
        drawLabel(first, fieldLabel, x, 586);
        textField(first, fieldName, value, x, 558, statWidth, 22);
    });

    drawSection(first, "Dycen", MARGIN, 528, PAGE_WIDTH - MARGIN * 2);
    for (let index = 0; index < 6; index += 1) {
        const die = character.dycen[index];
        const x = MARGIN + index * 91;
        drawLabel(first, `Dycen ${index + 1}`, x, 487);
        textField(
            first,
            `dycen_${index + 1}`,
            die ? `d${die.numberOfFaces}\n${die.faces.join(", ")}` : "",
            x,
            448,
            82,
            34,
            { multiline: true, fontSize: 7.5 },
        );
    }

    const columnGap = 14;
    const columnWidth = (PAGE_WIDTH - MARGIN * 2 - columnGap) / 2;
    const leftX = MARGIN;
    const rightX = MARGIN + columnWidth + columnGap;

    drawSection(first, "Motivation & Traits", leftX, 424, columnWidth);
    drawLabel(first, "Motivation Effect", leftX, 388);
    textField(
        first,
        "motivation_effect",
        MOTIVATION_OPTIONS.find((option) => option.name === character.motivation)?.effect ?? "",
        leftX,
        320,
        columnWidth,
        60,
        { multiline: true, fontSize: 8 },
    );
    drawLabel(first, "Character Trait", leftX, 306);
    textField(
        first,
        "character_trait",
        [
            character.roleplayTraits.positiveAdjective,
            character.roleplayTraits.negativeAdjective,
            character.roleplayTraits.professionNoun,
            character.roleplayTraits.talentPhrase,
        ].join(" • "),
        leftX,
        258,
        columnWidth,
        42,
        { multiline: true, fontSize: 8 },
    );
    drawLabel(first, "Roleplayer Bonus", leftX, 244);
    textField(
        first,
        "bonus_trait",
        character.roleplayTraits.roleplayerTrait
            ? [
                  character.roleplayTraits.roleplayerTrait.positiveAdjective,
                  character.roleplayTraits.roleplayerTrait.positiveNoun,
                  character.roleplayTraits.roleplayerTrait.actionPhrase,
              ].join(" • ")
            : "",
        leftX,
        190,
        columnWidth,
        48,
        { multiline: true, fontSize: 8 },
    );
    drawLabel(first, "Class Roleplay Traits", leftX, 176);
    firstPage.drawRectangle({
        x: leftX,
        y: 98,
        width: columnWidth,
        height: 70,
        color: LIGHT_GRAY,
        borderColor: BLACK,
        borderWidth: 0.75,
    });
    drawStaticText(
        first,
        classData.stats.roleplayTraitTerms.join(" • "),
        leftX + 8,
        146,
        columnWidth - 16,
        { size: 9, italic: true },
    );

    drawSection(first, "Features", rightX, 424, columnWidth);
    for (let index = 0; index < 3; index += 1) {
        const item = character.items[index];
        drawFeatureCard(
            first,
            `item_${index + 1}`,
            item
                ? `${item.name}\nCost: ${item.cost ?? "Free"} | Uses: ${item.uses ?? "∞"}\n${item.description}`
                : "",
            rightX,
            388 - index * 54,
            columnWidth,
            46,
            "Item",
        );
    }
    for (let index = 0; index < 3; index += 1) {
        const passive = character.passives[index];
        drawFeatureCard(
            first,
            `passive_${index + 1}`,
            passive
                ? `${passive.name}${passive.enhanced ? " (Enhanced)" : ""}\n${passive.description}`
                : "",
            rightX,
            226 - index * 54,
            columnWidth,
            46,
            "Passive",
        );
    }

    const secondPage = document.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    const second = createContext(secondPage);
    secondPage.drawImage(logo, {
        x: MARGIN,
        y: 740,
        width: 138,
        height: 50,
    });
    secondPage.drawText(`${character.name} — Class Arts`, {
        x: MARGIN,
        y: 735,
        size: 12,
        font: serifFont,
        color: DARK,
    });
    secondPage.drawLine({
        start: { x: MARGIN, y: 724 },
        end: { x: PAGE_WIDTH - MARGIN, y: 724 },
        thickness: 1.2,
        color: BLACK,
    });

    const selectedUpgrades = (classData.classUpgrades ?? []).filter(({ roll }) =>
        character.upgrades.includes(roll),
    );
    const effectiveArts = classData.classArts
        .map((baseArt) => {
            const upgrade = selectedUpgrades.find(
                (entry) =>
                    !("art" in entry) && entry.baseArtType === baseArt.artType,
            );
            return upgrade
                ? resolveClassUpgrade(classData.classArts, upgrade)
                : baseArt;
        })
        .concat(
            selectedUpgrades
                .filter((upgrade) => "art" in upgrade)
                .map((upgrade) => resolveClassUpgrade(classData.classArts, upgrade)),
        );

    for (let index = 0; index < effectiveArts.length; index += 1) {
        const art = effectiveArts[index];
        const y = 690 - index * 112;
        drawSection(
            second,
            `${art.artType}: ${art.name}`,
            MARGIN,
            y,
            PAGE_WIDTH - MARGIN * 2,
        );
        const metadata = [
            art.cost !== undefined ? `Cost: ${nodeToText(art.cost)}` : "",
            art.target !== undefined ? `Target: ${nodeToText(art.target)}` : "",
            art.range !== undefined ? `Range: ${nodeToText(art.range)}` : "",
            art.trigger !== undefined ? `Trigger: ${nodeToText(art.trigger)}` : "",
            art.limit !== undefined ? `Limit: ${nodeToText(art.limit)}` : "",
        ]
            .filter(Boolean)
            .join(" | ");
        drawStaticText(
            second,
            `${metadata}${metadata ? "\n" : ""}${art.description}\n${nodeToText(art.content)}`,
            MARGIN + 8,
            y - 22,
            PAGE_WIDTH - MARGIN * 2 - 16,
            { size: 7.5, maxLines: 8 },
        );
    }

    const bytes = await document.save();
    return new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
}
