import type { ReactNode } from "react";

export type LootTableEntry = {
    roll: number;
    name: string;
    upgrade: ReactNode;
};
