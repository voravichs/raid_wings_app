"use client";

import type { KeyboardEvent, ReactNode } from "react";
import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import ContentCard from "@/components/ui/ContentCard";
import TagList from "@/components/ui/TagList";
import UpgradeHighlight from "@/components/ui/UpgradeHighlight";

type ExpandableClassArtCardProps = Readonly<{
    id: string;
    artType: string;
    name: string;
    description: string;
    tags: readonly string[];
    upgraded?: boolean;
    footerAction?: ReactNode;
    children: ReactNode;
}>;

export default function ExpandableClassArtCard({
    id,
    artType,
    name,
    description,
    tags,
    upgraded = false,
    footerAction,
    children,
}: ExpandableClassArtCardProps) {
    const [detailsOpen, setDetailsOpen] = useState(false);
    const reduceMotion = useReducedMotion();

    function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setDetailsOpen((open) => !open);
        }
    }

    return (
        <ContentCard className="mt-0 min-h-[235px]">
            <div
                role="button"
                tabIndex={0}
                aria-expanded={detailsOpen}
                aria-controls={detailsOpen ? `${id}-details` : undefined}
                onClick={() => setDetailsOpen((open) => !open)}
                onKeyDown={handleKeyDown}
                className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
            >
                <div className="flex items-start justify-between gap-4">
                    <h4 id={id} className="text-lg font-bold text-ink">
                        {artType}:{" "}
                        {upgraded ? (
                            <UpgradeHighlight className="font-bold">{name}</UpgradeHighlight>
                        ) : (
                            <span className="font-bold text-sky-dark">{name}</span>
                        )}
                    </h4>
                    <FiChevronDown
                        aria-hidden="true"
                        className={`mt-1 shrink-0 transition-transform ${
                            detailsOpen ? "rotate-180" : ""
                        }`}
                    />
                </div>
                <p className="mt-0">
                    <em>{description}</em>
                </p>

                <div
                    aria-hidden="true"
                    className="my-2 h-px w-full border-t border-sky-dark/25"
                />

                <TagList tags={tags} />
            </div>
            <AnimatePresence initial={false}>
                {detailsOpen && (
                    <motion.div
                        id={`${id}-details`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={
                            reduceMotion
                                ? { duration: 0 }
                                : { duration: 0.2, ease: "easeInOut" }
                        }
                        className="overflow-hidden"
                    >
                        <div className="mt-4">{children}</div>
                    </motion.div>
                )}
            </AnimatePresence>
            {footerAction && (
                <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-sky-dark/20 pt-4">
                    {footerAction}
                </div>
            )}
        </ContentCard>
    );
}
