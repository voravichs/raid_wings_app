import type { LootTableEntry } from "../lootTableTypes";
import { Dycen, MV } from "@/mdx-components";

type ClassId = "astra" | "gambit" | "phoenix" | "quill" | "warden" | "zephyr";

export const classUpgradeData = {
    astra: [
        { roll: 1, name: "Light Art: Great Vault", upgrade: <>Range is now <strong>Melee 2</strong>, can target entities at 2 height levels above or below, and allows <strong>Ascend 2</strong> or <strong>Descend 2</strong> for free.</> },
        { roll: 2, name: "Heavy Art: Astral Dropkick", upgrade: <>Deals an additional <Dycen/> of damage. Range is now <strong>Full Arena</strong>. Upon attacking, return to your starting height. No longer deals recoil damage.</> },
        { roll: 3, name: "Special Art: Dodging Tailwind", upgrade: <>Now allows you and 2 other allies to take the <strong>Dodge</strong> action.</> },
        { roll: 4, name: "Technical Art: Stellar Soar", upgrade: <>While at the maximum height level of the arena, gain <Dycen/> at the start of the round.</> },
        { roll: 5, name: "Defensive Art: Daring Rescue", upgrade: <>Range is now <strong>Half Arena</strong>. Instead of sharing <MV/>, ally gains <MV/> equal to the current <MV/>.</> },
        { roll: 6, name: "Perfect Dodge", upgrade: <>Gain Passive: When using the <strong>Dodge</strong> action, roll an additional <Dycen/>.</> },
    ],
    gambit: [
        { roll: 1, name: "Light Art: Highest Roll", upgrade: <>Deals an additional <Dycen/> of damage. Gain the effects of <strong>Advantage</strong> for the rest of the round.</> },
        { roll: 2, name: "Heavy Art: Everyone, All In", upgrade: <>When you use this skill, you may use <Dycen/> and <Dycen/> values from any other party member. Gain +2 to each <Dycen/> roll for each other party member's <Dycen/> used.</> },
        { roll: 3, name: "Special Art: Double Advantage", upgrade: <>Can now target you and 2 other party members, and grants 2 Stacks of <strong>Advantage</strong>.</> },
        { roll: 4, name: "Technical Art: Dycen God", upgrade: <>At the start of a combat node, automatically roll from the Special <Dycen/> Loot table to use for the rest of battle. <strong>Fortune</strong> now builds up to a second Special <Dycen/>.</> },
        { roll: 5, name: "Defensive Art: Endless Duelling", upgrade: <>Remove limit: No longer once per combat node.</> },
        { roll: 6, name: "Perfect Advantage", upgrade: <>When you spend <strong>Advantage</strong>, you can instantly take any value available on the <Dycen/> without rolling.</> },
    ],
    phoenix: [
        { roll: 1, name: "", upgrade: <></> },
        { roll: 2, name: "", upgrade: <></> },
        { roll: 3, name: "", upgrade: <></> },
        { roll: 4, name: "Technical Art: Immortality", upgrade: <>Remove limit: No longer once per rest. When you revive with this Art, reduce your max HP by 5, and only restore <Dycen/> HP. When you drop to 0 max HP, you become incapacitated as normal, but cannot be revived during the combat node with a Revival Bean. The reduced max HP returns to normal after the combat node.</> },
        { roll: 5, name: "", upgrade: <></> },
        { roll: 6, name: "", upgrade: <></> },
    ],
    quill: [
        { roll: 1, name: "", upgrade: <></> },
        { roll: 2, name: "", upgrade: <></> },
        { roll: 3, name: "", upgrade: <></> },
        { roll: 4, name: "", upgrade: <></> },
        { roll: 5, name: "", upgrade: <></> },
        { roll: 6, name: "", upgrade: <></> },
    ],
    warden: [
        { roll: 1, name: "", upgrade: <></> },
        { roll: 2, name: "", upgrade: <></> },
        { roll: 3, name: "", upgrade: <></> },
        { roll: 4, name: "", upgrade: <></> },
        { roll: 5, name: "", upgrade: <></> },
        { roll: 6, name: "", upgrade: <></> },
    ],
    zephyr: [
        { roll: 1, name: "", upgrade: <></> },
        { roll: 2, name: "", upgrade: <></> },
        { roll: 3, name: "", upgrade: <></> },
        { roll: 4, name: "", upgrade: <></> },
        { roll: 5, name: "", upgrade: <></> },
        { roll: 6, name: "", upgrade: <></> },
    ],
} satisfies Record<ClassId, readonly LootTableEntry[]>;
