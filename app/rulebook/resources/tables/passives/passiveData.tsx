import type { LootTableEntry } from "../lootTableTypes";
import { MV } from "@/mdx-components";
import { Dycen } from "@/mdx-components";

export const passiveData: readonly LootTableEntry[] = [
    { roll: 1, name: "Jet Talons", upgrade: <>+<MV /><MV />[<MV /><MV /><MV /><MV />] every turn</> },
    { roll: 2, name: "Height Advantage", upgrade: <>+2[3] to all <Dycen /> rolls when there is a height difference between you and the target</> },
    { roll: 3, name: "Polytechnic", upgrade: <>+3[5] to all non-combat skill checks</> },
    { roll: 4, name: "Second Wind", upgrade: <>When clashing an attack reduces the damage to 0, heal <Dycen /><Dycen /> HP</> },
    { roll: 5, name: "Pain Attunement", upgrade: <>For every 10[7] damage taken in a single turn, gain +<Dycen /> next turn</> },
    { roll: 6, name: "Interceptor", upgrade: <>+3[5] to all clash rolls</> },
    { roll: 7, name: "", upgrade: <></> },
    { roll: 8, name: "", upgrade: <></> },
    { roll: 9, name: "", upgrade: <></> },
    { roll: 10, name: "Vantage", upgrade: <>For any <Dycen/> roll, you may roll <Dycen/><Dycen/> and take either result.</> },
    { roll: 11, name: "", upgrade: <></> },
    { roll: 12, name: "", upgrade: <></> },
    { roll: 13, name: "", upgrade: <></> },
    { roll: 14, name: "", upgrade: <></> },
    { roll: 15, name: "", upgrade: <></> },
    { roll: 16, name: "Momentum", upgrade: <>For every 5[3] <MV/> remaining at the end of a round, gain +<Dycen /> next turn</> },
    { roll: 17, name: "Bloody Feathers", upgrade: <>While below 25% [50%] HP, gain +<Dycen /> to all <Dycen /> rolls</> },
    { roll: 18, name: "Pristine Feathers", upgrade: <>While at maximum [at least 75%] HP, gain +<Dycen /><Dycen /> at the start of your turn.</> },
    { roll: 19, name: "Grit", upgrade: <>When you would fall to 0 HP, instead fall to 1 HP, once per battle. [Then regain <Dycen /><Dycen /> HP]</> },
    { roll: 20, name: "Dycen Battery", upgrade: <>+<Dycen />[<Dycen /><Dycen />] every turn</> },
];
