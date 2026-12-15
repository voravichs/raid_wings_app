import type { ReactNode } from "react";
import ExpandableClassArtCard from "@/components/ui/ExpandableClassArtCard";
import ContentCard from "@/components/ui/ContentCard";
import GradientRule from "@/components/ui/GradientRule";
import TagList from "@/components/ui/TagList";

type ClassArtCardProps = Readonly<{
    id: string;
    artType: string;
    name: string;
    description: string;
    tags: readonly string[];
    cost?: ReactNode;
    target?: ReactNode;
    range?: ReactNode;
    trigger?: ReactNode;
    limit?: ReactNode;
    expandable?: boolean;
    children: ReactNode;
}>;

export default function ClassArtCard({
    id,
    artType,
    name,
    description,
    tags,
    cost,
    target,
    range,
    trigger,
    limit,
    expandable = false,
    children,
}: ClassArtCardProps) {
    const hasArtMetadata =
        cost !== undefined ||
        target !== undefined ||
        range !== undefined ||
        trigger !== undefined ||
        limit !== undefined;
    const artDetails = (
        <>
            {(cost !== undefined || target !== undefined || range !== undefined) && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {cost !== undefined && (
                        <span className="block text-center">
                            <strong>Cost:</strong> {cost}
                        </span>
                    )}
                    {target !== undefined && (
                        <span className="block text-center">
                            <strong>Target:</strong> {target}
                        </span>
                    )}
                    {range !== undefined && (
                        <span className="block text-center">
                            <strong>Range:</strong> {range}
                        </span>
                    )}
                </div>
            )}

            {trigger !== undefined && (
                <span className="block text-center">
                    <strong>Trigger:</strong> {trigger}
                </span>
            )}
            {limit !== undefined && (
                <span className="block text-center">
                    <strong>Limit:</strong> {limit}
                </span>
            )}

            {hasArtMetadata ? <div className="mt-4">{children}</div> : children}
        </>
    );

    if (expandable) {
        return (
            <ExpandableClassArtCard
                id={id}
                artType={artType}
                name={name}
                description={description}
                tags={tags}
            >
                {artDetails}
            </ExpandableClassArtCard>
        );
    }

    return (
        <ContentCard>
            <h4 id={id}>
                <span className="font-bold text-ink">{artType}:</span>{" "}
                <span className="font-bold text-sky-dark">{name}</span>
            </h4>
            <p className="mt-0">
                <em>{description}</em>
            </p>

            <GradientRule />

            <TagList tags={tags} />

            {artDetails}
        </ContentCard>
    );
}
