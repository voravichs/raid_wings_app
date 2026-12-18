import type { ReactNode } from "react";

export type LootTableEntry = {
    roll: number;
    name: string;
    cost?: ReactNode;
    uses?: ReactNode;
    upgrade: ReactNode;
};
