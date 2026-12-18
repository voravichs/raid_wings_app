import type { ReactNode } from "react";
import ClassArtCard from "@/components/ui/ClassArtCard";
import ClassArtUpgradeToggle from "@/components/ui/ClassArtUpgradeToggle";
import { resolveClassUpgrade } from "./upgrades";
import type { ClassArtData, ClassUpgradeData } from "./types";

export { default as UpgradeHighlight } from "@/components/ui/UpgradeHighlight";

export function highlightBracketedTerms(text: string): ReactNode {
    return text.split(/(\[[^\]]+\])/g).map((part, index) =>
        part.startsWith("[") && part.endsWith("]") ? (
            <span
                key={index}
                className="inline-block rounded-md border border-sky-dark/30 bg-sky/20 px-1.5 py-0.5 text-sky-dark"
            >
                {part.slice(1, -1)}
            </span>
        ) : (
            part
        ),
    );
}

export function JobClassIntroduction({
    paragraphs,
}: {
    paragraphs: readonly ReactNode[];
}) {
    return (
        <>
            {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
            ))}
        </>
    );
}

export function JobClassArts({
    arts,
    expandable = false,
    upgrades = [],
}: {
    arts: readonly ClassArtData[];
    expandable?: boolean;
    upgrades?: readonly ClassUpgradeData[];
}) {
    const cards = arts.map((art) => {
        const matchingUpgrades = upgrades.filter((upgrade) =>
            upgrade.roll !== 6 && "baseArtType" in upgrade && upgrade.baseArtType === art.artType,
        );
        if (matchingUpgrades.length > 1) {
            throw new Error(`Multiple upgrades found for ${art.artType}.`);
        }
        if (matchingUpgrades.length === 1) {
            if (expandable) throw new Error("Upgraded class arts cannot be expandable.");
            return (
                <ClassArtUpgradeToggle
                    key={`${art.id}-${art.name}`}
                    baseArt={art}
                    upgradedArt={resolveClassUpgrade(arts, matchingUpgrades[0])}
                />
            );
        }
        const { content, ...card } = art;
        return (
            <ClassArtCard key={`${art.id}-${art.name}`} {...card} expandable={expandable}>
                {content}
            </ClassArtCard>
        );
    });

    return expandable ? (
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">{cards}</div>
    ) : (
        <>
            {cards}
        </>
    );
}
