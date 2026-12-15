import type { ReactNode } from "react";
import ClassArtCard from "@/components/ui/ClassArtCard";
import type { ClassArtData } from "./types";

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
}: {
    arts: readonly ClassArtData[];
    expandable?: boolean;
}) {
    const cards = arts.map(({ content, ...art }) => (
        <ClassArtCard key={`${art.id}-${art.name}`} {...art} expandable={expandable}>
            {content}
        </ClassArtCard>
    ));

    return expandable ? (
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">{cards}</div>
    ) : (
        <>
            {cards}
        </>
    );
}
