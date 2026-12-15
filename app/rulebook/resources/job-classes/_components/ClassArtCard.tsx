import type { ReactNode } from "react";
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
    children,
}: ClassArtCardProps) {
    return (
        <ContentCard>
            <h4 id={id}>
                {artType}: <span className="text-ink">{name}</span>
            </h4>
            <p className="mt-0">
                <em>{description}</em>
            </p>

            <GradientRule />

            <TagList tags={tags} />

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

            {children}
        </ContentCard>
    );
}
