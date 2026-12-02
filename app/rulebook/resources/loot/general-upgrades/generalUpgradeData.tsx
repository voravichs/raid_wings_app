import type { LootTableEntry } from "../lootTableTypes";
import { MV } from "@/mdx-components";
import { Dycen } from "@/mdx-components";

export const generalUpgradeData: readonly LootTableEntry[] = [
    { roll: 1, upgrade: <>+<MV /><MV /> every turn</> },
    { roll: 2, upgrade: <>+2 to all <Dycen /> rolls when there is a height difference between you and the target</> },
    { roll: 3, upgrade: <>+3 to all non-combat skill checks</> },
    { roll: 4, upgrade: <>When clashing an attack reduces the damage to 0, heal <Dycen /> HP</> },
    { roll: 5, upgrade: <>For every 5 damage taken in a single turn, gain +<Dycen /> next turn</> },
    { roll: 6, upgrade: <></> },
    { roll: 7, upgrade: <></> },
    { roll: 8, upgrade: <></> },
    { roll: 9, upgrade: <></> },
    { roll: 10, upgrade: <></> },
    { roll: 11, upgrade: <></> },
    { roll: 12, upgrade: <></> },
    { roll: 13, upgrade: <></> },
    { roll: 14, upgrade: <></> },
    { roll: 15, upgrade: <></> },
    { roll: 16, upgrade: <>For every 5 <MV/> remaining at the end of a round, gain +<Dycen /> next turn</> },
    { roll: 17, upgrade: <>While below 25% HP, gain +<Dycen /> to all <Dycen /> rolls</> },
    { roll: 18, upgrade: <>While at maximum HP, gain +<Dycen /><Dycen /> at the start of your turn.</> },
    { roll: 19, upgrade: <>When you would fall to 0 HP, instead fall to 1 HP, once per battle.</> },
    { roll: 20, upgrade: <>+<Dycen /> every turn</> },
];
