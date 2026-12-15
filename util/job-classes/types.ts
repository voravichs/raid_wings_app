import type { ReactNode } from "react";

export type ClassArtData = {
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
    content: ReactNode;
};

export type JobClassData = {
    name: string;
    subtitle: string;
    tags: readonly string[];
    introduction: readonly ReactNode[];
    stats: {
        hp: number;
        mv: number;
        roleplayTrait: string;
        roleplayTraitDescription: ReactNode;
        roleplayTraitTerms: readonly string[];
    };
    classArts: readonly ClassArtData[];
    nextLabel: string;
    nextHref: string;
};
