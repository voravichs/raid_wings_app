"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import OnThisPage, { type OnThisPageHeading } from "./OnThisPage";
import { rulebookExtraHeadingIds } from "@/util/rulebook/rulebookPageHeadings";

export default function RulebookOnThisPage() {
    const pathname = usePathname();
    const [headings, setHeadings] = useState<readonly OnThisPageHeading[]>([]);

    useEffect(() => {
        const main = document.querySelector("main");
        if (!main) throw new Error("Rulebook content is missing its main element.");

        const existingLinks = new Set(rulebookExtraHeadingIds[pathname] ?? []);
        let frame: number | null = null;

        function updateHeadings() {
            frame = null;
            if (!main) return;
            const elements = Array.from(main.querySelectorAll<HTMLElement>("h2, h3, h4[id]"))
                .filter((element) =>
                    element.getClientRects().length > 0 &&
                    (element.tagName !== "H4" || existingLinks.has(element.id)),
                );
            const nextHeadings = elements.map((element): OnThisPageHeading => {
                const label = (element.textContent ?? "").trim().replace(/\s+/g, " ");
                if (!element.id) {
                    throw new Error(`Rulebook heading "${label}" is missing an id.`);
                }
                return { id: element.id, label, level: element.tagName === "H2" ? 2 : 3 };
            });
            setHeadings((previous) =>
                previous.length === nextHeadings.length &&
                previous.every((heading, index) =>
                    heading.id === nextHeadings[index].id &&
                    heading.label === nextHeadings[index].label &&
                    heading.level === nextHeadings[index].level,
                )
                    ? previous
                    : nextHeadings,
            );
        }

        function scheduleUpdate() {
            if (frame === null) frame = requestAnimationFrame(updateHeadings);
        }

        const observer = new MutationObserver(scheduleUpdate);
        observer.observe(main, {
            childList: true,
            subtree: true,
            characterData: true,
            attributes: true,
            attributeFilter: ["id", "style", "hidden"],
        });
        updateHeadings();
        return () => {
            observer.disconnect();
            if (frame !== null) cancelAnimationFrame(frame);
        };
    }, [pathname]);

    return <OnThisPage headings={headings} />;
}
