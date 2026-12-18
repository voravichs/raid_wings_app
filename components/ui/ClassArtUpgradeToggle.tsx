"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import ClassArtCard from "./ClassArtCard";
import type { ClassArtData } from "@/util/job-classes/types";

export default function ClassArtUpgradeToggle({
    baseArt,
    upgradedArt,
    footerAction,
    initialShowUpgrade = false,
    expandable = false,
}: {
    baseArt: ClassArtData;
    upgradedArt: ClassArtData;
    footerAction?: ReactNode;
    initialShowUpgrade?: boolean;
    expandable?: boolean;
}) {
    const [showUpgrade, setShowUpgrade] = useState(initialShowUpgrade);
    const { content, ...art } = showUpgrade ? upgradedArt : baseArt;
    const toggle = (
        <button
            type="button"
            aria-label={`Show upgrade for ${baseArt.name}`}
            aria-pressed={showUpgrade}
            onClick={() => setShowUpgrade((current) => !current)}
            className="cursor-pointer rounded-md border border-sky-dark/30 px-3 py-1 text-sm font-semibold text-sky-dark hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
        >
            {showUpgrade ? "Upgrade on" : "Show upgrade"}
        </button>
    );

    return (
        <ClassArtCard
            {...art}
            expandable={expandable}
            upgraded={showUpgrade}
            headerAction={footerAction ? undefined : toggle}
            footerAction={
                footerAction ? (
                    <>
                        {toggle}
                        {footerAction}
                    </>
                ) : undefined
            }
        >
            {content}
        </ClassArtCard>
    );
}
