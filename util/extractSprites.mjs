import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const spritesDirectory = path.resolve(scriptDirectory, "../public/sprites");
const columns = 5;
const rows = 4;
const spriteHeight = 64;

async function extractSprites() {
    const directoryEntries = await readdir(spritesDirectory);
    const sheetNames = directoryEntries
        .filter((name) => name.endsWith("_icon_master.png"))
        .sort();
    const tokenSheetNames = directoryEntries
        .filter((name) => name.endsWith("_icon_master_tokens.png"))
        .sort();

    if (sheetNames.length === 0 && tokenSheetNames.length === 0) {
        throw new Error(`No sprite or token sheets found in ${spritesDirectory}`);
    }

    for (const sheetName of sheetNames) {
        const sheetPath = path.join(spritesDirectory, sheetName);
        const isWideSpriteSheet = /^(chiro|draco)_/.test(sheetName);
        const spriteWidth = isWideSpriteSheet ? 96 : 64;
        const metadata = await sharp(sheetPath).metadata();

        if (!metadata.width || !metadata.height) {
            throw new Error(`Could not read dimensions for ${sheetName}`);
        }

        const cellWidth = metadata.width / columns;
        const cellHeight = metadata.height / rows;
        const scale = cellHeight / spriteHeight;

        if (
            !Number.isInteger(cellWidth) ||
            !Number.isInteger(cellHeight) ||
            !Number.isInteger(scale) ||
            cellWidth !== spriteWidth * scale
        ) {
            throw new Error(
                `Unexpected dimensions for ${sheetName}: ${metadata.width}x${metadata.height}`,
            );
        }

        const sheetNameBase = sheetName.replace("_icon_master.png", "");
        const sheetOutputDirectory = path.join(spritesDirectory, sheetNameBase);
        await mkdir(sheetOutputDirectory, { recursive: true });

        for (let index = 0; index < columns * rows; index += 1) {
            const left = (index % columns) * cellWidth;
            const top = Math.floor(index / columns) * cellHeight;
            const outputName = `${sheetNameBase}_${String(index + 1).padStart(2, "0")}.png`;

            await sharp(sheetPath)
                .extract({ left, top, width: cellWidth, height: cellHeight })
                .png()
                .toFile(path.join(sheetOutputDirectory, outputName));
        }

        console.log(`Extracted ${columns * rows} sprites from ${sheetName}`);
    }

    for (const sheetName of tokenSheetNames) {
        const sheetPath = path.join(spritesDirectory, sheetName);
        const metadata = await sharp(sheetPath).metadata();

        if (!metadata.width || !metadata.height) {
            throw new Error(`Could not read dimensions for ${sheetName}`);
        }

        const cellWidth = metadata.width / columns;
        const cellHeight = metadata.height / rows;
        if (
            !Number.isInteger(cellWidth) ||
            !Number.isInteger(cellHeight) ||
            cellWidth !== spriteHeight * 10 ||
            cellHeight !== spriteHeight * 10
        ) {
            throw new Error(
                `Unexpected dimensions for ${sheetName}: ${metadata.width}x${metadata.height}`,
            );
        }

        const sheetNameBase = sheetName.replace("_icon_master_tokens.png", "");
        const sheetOutputDirectory = path.join(spritesDirectory, sheetNameBase);
        await mkdir(sheetOutputDirectory, { recursive: true });

        for (let index = 0; index < columns * rows; index += 1) {
            const left = (index % columns) * cellWidth;
            const top = Math.floor(index / columns) * cellHeight;
            const outputName =
                `${sheetNameBase}_token_${String(index + 1).padStart(2, "0")}.png`;

            await sharp(sheetPath)
                .extract({ left, top, width: cellWidth, height: cellHeight })
                .png()
                .toFile(path.join(sheetOutputDirectory, outputName));
        }

        console.log(`Extracted ${columns * rows} tokens from ${sheetName}`);
    }
}

await extractSprites();
