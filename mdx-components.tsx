import type { ComponentProps } from "react";
import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import { FaDiceD6, FaStarOfLife } from "react-icons/fa6";

// Shared UI components
import ContentCard from "@/components/ui/ContentCard";
import GradientRule from "@/components/ui/GradientRule";
import JobClassStats from "@/util/job-classes/JobClassStats";
import { LeftPictureCard, RightPictureCard } from "@/components/ui/PictureCard";
import RulebookCallout from "@/components/ui/RulebookCallout";
import RulebookPageNavigation from "@/components/ui/RulebookPageNavigation";
import TagList from "@/components/ui/TagList";
import { JobClassArts, JobClassIntroduction } from "@/util/job-classes/helpers";

// Shared dice components
import D6RollResult from "@/components/dice/D6RollResult";
import DiceContestComparison from "@/components/dice/DiceContestComparison";

// Rulebook resource components
import UpgradeLootTable from "@/app/rulebook/resources/tables/_components/UpgradeLootTable";
import DungeonGraphVisualizer from "@/app/rulebook/resources/generating-dungeons/_components/DungeonGraphVisualizer";
import EventWeightTable from "@/app/rulebook/resources/generating-dungeons/_components/EventWeightTable";
import ClassArtCard from "@/components/ui/ClassArtCard";

function MdxFaDiceD6({
    className,
    ...props
}: ComponentProps<typeof FaDiceD6>) {
    return (
        <FaDiceD6
            role="img"
            aria-label="Dycen"
            {...props}
            className={`inline-block align-[-0.125em] text-sky-dark ${className ?? ""} size-5`}
        />
    );
}

function MdxMovementIcon({
    className,
    style,
}: Pick<ComponentProps<typeof Image>, "className" | "style">) {
    return (
        <Image
            src="/icons/icon.svg"
            alt="MV"
            width={20}
            height={20}
            className={`inline-block align-[-0.125em] size-5 ${className ?? ""}`}
            style={style}
        />
    );
}

function MdxFaStar({
    className,
    ...props
}: ComponentProps<typeof FaStarOfLife>) {
    return (
        <FaStarOfLife
            role="img"
            aria-label="Variable, see details"
            {...props}
            className={`inline-block align-[-0.125em] ${className ?? ""} size-5`}
        />
    );
}

export { MdxFaDiceD6 as Dycen };
export { MdxMovementIcon as MV };
export { MdxFaStar as Star };

export function useMDXComponents(components: MDXComponents): MDXComponents {
    return {
        ...components,
        Dycen: MdxFaDiceD6,
        MV: MdxMovementIcon,
        Star: MdxFaStar,
        RulebookPageNavigation,
        JobClassStats,
        JobClassArts,
        JobClassIntroduction,
        RulebookCallout,
        ContentCard,
        GradientRule,
        TagList,
        LeftPictureCard,
        RightPictureCard,
        D6RollResult,
        DiceContestComparison,
        UpgradeLootTable,
        DungeonGraphVisualizer,
        EventWeightTable,
        ClassArtCard,
    };
}
