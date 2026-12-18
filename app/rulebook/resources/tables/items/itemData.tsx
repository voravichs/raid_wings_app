import type { LootTableEntry } from "../lootTableTypes";
import { Dycen, MV, Star } from "@/mdx-components";

export const itemData: readonly LootTableEntry[] = [
    { roll: 1, name: "Inverter", cost: <Dycen />, uses: "∞", upgrade: <>Until the end of the round, multiply the result of every <Dycen /> by -1</> },
    { roll: 2, name: "Wing Armor", cost: "Free", uses: "∞", upgrade: <>Ascending 1 height level costs 1 additional <MV/>. Take 2 less damage from attacks.</> },
    { roll: 3, name: "Secret Poncho Compartments", cost: <Dycen />, uses: "∞", upgrade: <>When using the Improvise action, you may acquire an item, at the GM's discretion, that would fit within your poncho compartments.</> },
    { roll: 4, name: "Lasso", cost: <Dycen />, uses: "∞", upgrade: <>Move adjacent to an ally in Half Arena range.</> },
    { roll: 5, name: "Shirking Cloak", cost: <Dycen />, uses: "∞", upgrade: <>Redirects any attack targeting you to another valid target within range.</> },
    { roll: 6, name: "Enmity Bell", cost: <Dycen />, uses: "∞", upgrade: <>Grants the effects of Taunt for the current round.</> },
    { roll: 7, name: "Illusory Dycen", cost: <Dycen />, uses: "∞", upgrade: <>Passive: At the start of a combat node, roll on the Dycen Loot Table, and gain the resulting Dycen for use in the current node. You may spend the <Dycen/> cost to reroll the result.</> },
    { roll: 8, name: "Extra Pair of Wings", cost: <Dycen />, uses: "∞", upgrade: <>While at a height level greater than 0, gain extra <MV/> equal to your base <MV/> for the current round.</> },
    { roll: 9, name: "Dycen Battery", cost: <Star />, uses: "∞", upgrade: <>Store a number of <Dycen/> for later use. When used again after being charged, the cost is free, and grants you the stored value.</> },
    { roll: 10, name: "Dream Goggles", cost: <Dycen />, uses: "∞", upgrade: <>See beyond darkness, trickery, and the illusions of the world.</> },
    { roll: 11, name: "Dycen Sharpener", cost: "Free", uses: 3, upgrade: <>Upon rolling the max value on a Dycen, expend a use to reroll and add to the sum.</> },
    { roll: 12, name: "Dycen Weight", cost: "Free", uses: 3, upgrade: <>Gain <strong>Advantage</strong> for the rest of the current round.</> },
    { roll: 13, name: "Icarus's Prototype", cost: <><Dycen /><Dycen /></>, uses: 3, upgrade: <>Ascend to the highest height level.</> },
    { roll: 14, name: "Explosive Sphere", cost: <Dycen />, uses: 1, upgrade: <>Deals 8d6 damage in a Burst 3 radius. This can cause friendly fire.</> },
    { roll: 15, name: "Dream Powder", cost: "Free", uses: 1, upgrade: <>Allies in a Burst 1 radius gain 1 <Dycen/> for the current round.</> },
    { roll: 16, name: "Shield Belt", cost: "Free", uses: 3, upgrade: <>During a clash, you may expend a use to gain a <Dycen/> in the clash for free.</> },
    { roll: 17, name: "Scanner", cost: "Free", uses: 3, upgrade: <>Scans a boss for 6 keywords.</> },
    { roll: 18, name: "Bottle of Caffeine", cost: "Free", uses: 3, upgrade: <>Gain 1d6 <MV /></> },
    { roll: 19, name: "Healing Balm", cost: "Free", uses: 1, upgrade: <>Heal an ally for 2d8 HP</> },
    { roll: 20, name: "Greater Healing Balm", cost: "Free", uses: 2, upgrade: <>Heal an ally for 2d10 HP</> },
];
