import type { LootTableEntry } from "../lootTableTypes";
import { MV } from "@/mdx-components";
import { Dycen } from "@/mdx-components";

export const passiveData: readonly LootTableEntry[] = [
    { roll: 1, name: "Jet Talons", upgrade: <>+<MV /><MV />[<MV /><MV /><MV /><MV />] every turn</> },
    { roll: 2, name: "Second Wind", upgrade: <>When clashing an attack reduces the damage to 0, heal -<Dycen />[-<Dycen /><Dycen />] HP</> },
    { roll: 3, name: "Polytechnic", upgrade: <>+2[5] to all non-combat skill checks</> },
    { roll: 4, name: "Mark of Death", upgrade: <>When you roll a natural 4 on a <Dycen/>, gain <Dycen/>[<Dycen /><Dycen />] once per turn.</> },
    { roll: 5, name: "Pain Attunement", upgrade: <>For every 10[7] damage taken in a single turn, gain +<Dycen /> next turn</> },
    { roll: 6, name: "Interceptor", upgrade: <>+2[4] to all clash rolls</> },
    { roll: 7, name: "Height Advantage", upgrade: <>+2[4] to all <Dycen /> rolls when there is a height difference between you and the target</> },
    { roll: 8, name: "Adept Scanner", upgrade: <>Roll an additional <Dycen />[<Dycen /><Dycen />] when using the Scan action</> },
    { roll: 9, name: "Unlimited Supply", upgrade: <>You may use the Revival Bean action for free once per battle [unlimited times per battle]. You may use this action even if you run out of Revival Beans.</> },
    { roll: 10, name: "Benevolence", upgrade: <>When you heal an ally, heal yourself for half the amount [the same amount].</> },
    { roll: 11, name: "Light Wings", upgrade: <>Ascending 1 height level costs only 1 <MV/> [is free], once per turn. </> },
    { roll: 12, name: "Dodge Attack", upgrade: <>When you successfully dodge an attack using the Dodge Action, deal <Dycen/>[<Dycen /><Dycen />] damage. </> },
    { roll: 13, name: "Defy Fate", upgrade: <>If you roll the lowest value on a <Dycen/>, you may reroll it and take the new value [Then add +3 to that value].</> },
    { roll: 14, name: "Long Reach", upgrade: <>Melee attacks gain a range of Half Arena [Full Arena]. [Attacks with Half Arena range gain a range of Full Arena]</> },
    { roll: 15, name: "Fully Prepared", upgrade: <>When rolling damage against an enemy that is fully Scanned, gain +<Dycen />[<Dycen /><Dycen />] to the roll</> },
    { roll: 16, name: "Stillness", upgrade: <>For every 5[3] <MV/> remaining at the end of a round, gain +<Dycen /> next turn</> },
    { roll: 17, name: "Bloody Feathers", upgrade: <>While below 25% [50%] HP, gain +<Dycen /> to all <Dycen /> rolls</> },
    { roll: 18, name: "Pristine Feathers", upgrade: <>While at maximum [at least 75%] HP, gain +<Dycen /><Dycen /> at the start of your turn.</> },
    { roll: 19, name: "Grit", upgrade: <>When you would fall to 0 HP, instead fall to 1 HP, once per battle. [Then heal for -<Dycen /><Dycen /> HP]</> },
    { roll: 20, name: "Dycen Battery", upgrade: <>+<Dycen />[<Dycen /><Dycen />] every turn</> },
];
