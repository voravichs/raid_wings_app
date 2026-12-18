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

export type ClassUpgradeData =
    | {
          roll: number;
          baseArtType: string;
          changes: Partial<Omit<ClassArtData, "id" | "artType">> & { name: string };
      }
    | {
          roll: number;
          art: ClassArtData;
      };

export type JobClassData = {
    name: string;
    subtitle: string;
    tags: readonly string[];
    introduction: readonly ReactNode[];
    stats: {
        hp: number;
        mv: number;
        roleplayTraitDescription: ReactNode;
        roleplayTraitTerms: readonly string[];
    };
    classArts: readonly ClassArtData[];
    classUpgrades?: readonly ClassUpgradeData[];
    nextLabel: string;
    nextHref: string;
};
