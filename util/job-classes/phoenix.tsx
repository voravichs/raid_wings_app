import { Dycen, Star } from "@/mdx-components";
import { highlightBracketedTerms, UpgradeHighlight } from "./helpers";
import type { JobClassData } from "./types";

export const PHOENIX_CLASS: JobClassData = {
    name: "Phoenix",
    subtitle: "Mythical Vitality",
    tags: ["Healing", "Self-Damage", "Explosion"],
    introduction: [
        <>
            The Dream speaks of a mythical Avia that comes back to life. You embody this myth to
            its fullest, channeling your Dycen into flames that burn your very life away. And when
            the wick of your life runs out, your enemies will witness your glorious 
            <strong>Resurrection</strong>.
        </>,
        <>
            A Phoenix need not be an Avia, other Wingkin can aspire to live up to the myth. Dycen, when 
            changed in a certain way, emit healing energies that can mend wounds and invigorate allies.
            Phoenixes train recklessly on the brink of death with this Dycen healing to rise again and again
            in battle. When they are skilled enough, Dycen augmentation can form fiery wings that both harm 
            and heal. Some may call you reckless, but you know that nothing can be gained without braving the flames first.
        </>,
    ],
    stats: {
        hp: 25,
        mv: 5,
        roleplayTraitTerms: ["Passionate", "On Fire", "Recklessness", "Not Today"],
        roleplayTraitDescription: highlightBracketedTerms(
            "You are [Passionate] and [On Fire], literally. Your [Recklessness] might get you killed one day, but [Not Today].",
        ),
    },
    classArts: [
        {
            id: "light-art",
            artType: "Light Art",
            name: "Fire Punch",
            description: "Some fire for them, and some fire for you.",
            tags: ["Attack", "Healing"],
            cost: <Dycen />,
            target: "1 Entity",
            range: "Melee 2",
            content: (
                <>
                    <p>Attack an entity in <strong>Melee 2</strong> range, dealing <Dycen /> damage.</p>
                    <p>Heal for -<Dycen /><Dycen /> HP.</p>
                </>
            ),
        },
        {
            id: "heavy-art",
            artType: "Heavy Art",
            name: "Fiery Molt",
            description: "Gather your flames inside yourself and explode!",
            tags: ["Attack", "Self-Damage", "AoE", "Explosion"],
            cost: <Star />,
            target: "Self, Burst 2",
            range: "Self",
            content: (
                <>
                    <p>
                        Spend any number of <Dycen />. Deal that much <Dycen /> damage to yourself and to
                        any entity within Burst 2. If the self-damage reduces your HP to below half
                        or to 0, deal an additional <Dycen /><Dycen />.
                    </p>
                </>
            ),
        },
        {
            id: "special-art",
            artType: "Special Art",
            name: "Cauterize",
            description: "Sear the wounds away.",
            tags: ["Healing", "Support"],
            cost: (
                <>
                    <Dycen /> <Dycen />
                </>
            ),
            target: "Self or 1 Ally",
            range: "Half Arena",
            content: (
                <>
                    <p>
                        You may target yourself or an ally with a Phoenix feather that burns
                        briefly, but seal wounds.
                    </p>
                    <p>
                        Deal <Dycen /> damage to the target using <strong>your</strong> <Dycen />, and the target
                        may heal for -<Dycen /><Dycen /> HP using <strong>their own</strong> <Dycen />.
                    </p>
                    <p>
                        If you have <strong>Second Life</strong>, targets heal an additional{" "}
                        -<Dycen /> HP.
                    </p>
                </>
            ),
        },
        {
            id: "technical-art",
            artType: "Technical Art",
            name: "Resurrection",
            description: "Immortal Phoenix, by the will of the Dream, rise again.",
            tags: ["Passive", "Healing", "AoE", "Explosion", "Limited"],
            limit: "Once per rest",
            content: (
                <>
                    <p>
                        Passive: Take <Dycen /> damage at the start of your turn. If you have{" "}
                        <strong>Second Life</strong>, heal yourself for -<Dycen /> HP.
                    </p>
                    <p>
                        When you drop 0 HP for the first time, you do not become incapacitated, and
                        cannot be revived with a Revival Bean. Instead, at the start of the next
                        round, restore yourself to full HP and explode in a Burst 2 around you for{" "}
                        <Dycen />, and gain the <strong>Second Life</strong> status effect.
                    </p>
                    <p>Upon dropping to 0 HP again, you will become incapacitated normally.</p>
                </>
            ),
        },
        {
            id: "defensive-art",
            artType: "Defensive Art",
            name: "Phoenix Pinion",
            description: "Your life-giving wings keep you safe.",
            tags: ["Passive", "Defensive", "Healing", "Support", "Limited"],
            limit: "Once per combat node",
            content: (
                <>
                    <p>
                        When you would fall to 0 HP, you may choose to live at 1 HP instead and
                        heal for -<Dycen /> HP.
                    </p>
                    <p>
                        If you have <strong>Second Life</strong>, heal for an additional -<Dycen /> HP.
                    </p>
                </>
            ),
        },
    ],
    classUpgrades: [
        {
            roll: 1,
            baseArtType: "Light Art",
            changes: {
                name: "Phoenix Uppercut",
                range: <UpgradeHighlight>Half Arena</UpgradeHighlight>,
                content: (
                    <>
                        <p>Attack an entity in range, dealing <Dycen /> damage.</p>
                        <p>Heal for -<Dycen /><Dycen /><UpgradeHighlight><Dycen /></UpgradeHighlight> HP.</p>
                        <p><UpgradeHighlight>If the healing would increase your HP above your maximum, deal an additional <Dycen /><Dycen /> to the target.</UpgradeHighlight></p>
                    </>
                ),
            },
        },
        {
            roll: 2,
            baseArtType: "Heavy Art",
            changes: {
                name: "Firebird's Furnace",
                content: (
                    <>
                        <p>
                            Spend any number of <Dycen />. Deal that much <Dycen /> damage to yourself and to
                            any entity within Burst 2. If the self-damage reduces your HP to below half
                            or to 0, deal an additional <Dycen />
                            <Dycen />.
                        </p>
                        <p>
                            <UpgradeHighlight>Any allies within the Burst 2 area heal for -<Dycen /> HP.</UpgradeHighlight>
                        </p>
                        <p>
                            <UpgradeHighlight>If you have <strong>Second Life</strong>, deal 1 less <Dycen /> damage to yourself.</UpgradeHighlight>
                        </p>
                    </>
                ),
            },
        },
        {
            roll: 3,
            baseArtType: "Special Art",
            changes: {
                name: "Surgical Cauterization",
                target: <UpgradeHighlight>Self and 1 Ally</UpgradeHighlight>,
                content: (
                    <>
                        <p>
                            <UpgradeHighlight>Target yourself and an ally </UpgradeHighlight> with a Phoenix feather that burns briefly, but seal wounds.
                        </p>
                        <p>
                            <UpgradeHighlight>Roll <Dycen /><Dycen /><Dycen /><Dycen />, then distribute the damage and healing as you wish between yourself and the targeted ally. You may choose to use your Dycen or the ally's Dycen for the distribution.</UpgradeHighlight>
                        </p>
                        <p>
                            If you have <strong>Second Life</strong>, <UpgradeHighlight>add an additional -<UpgradeHighlight><Dycen /><Dycen /></UpgradeHighlight> HP to the healing distribution.</UpgradeHighlight>.
                        </p>
                    </>
                ),
            },
        },
        {
            roll: 4,
            baseArtType: "Technical Art",
            changes: {
                name: "Immortality",
                limit: <UpgradeHighlight>No longer limited to once per rest</UpgradeHighlight>,
                content: (
                    <>
                        <p>
                            Passive: Take <Dycen /> damage at the start of your turn. If you have
                            <strong>Second Life</strong>, heal yourself for -<Dycen /> HP.
                        </p>
                        <p>
                            When you drop to 0 HP, you do not become incapacitated, and cannot be revived
                            with a Revival Bean. Instead, at the start of the next round,{" "}
                            <UpgradeHighlight>reduce your maximum HP by <Dycen /><Dycen /> and heal for -<Dycen /><Dycen /> HP</UpgradeHighlight>,
                            explode in a Burst 2 around you for <Dycen /> damage, and gain the <strong>Second Life</strong> status effect.
                        </p>
                        <p>
                            <UpgradeHighlight>
                                When you drop to 0 maximum HP, you become incapacitated as normal, but
                                cannot be revived with a Revival Bean during the combat node. After a
                                combat node, your maximum HP returns to normal and you heal for -<Dycen /><Dycen /> HP.
                            </UpgradeHighlight>
                        </p>
                    </>
                ),
            },
        },
        {
            roll: 5,
            baseArtType: "Defensive Art",
            changes: {
                name: "Phoenix Down",
                description: "Your life-giving wings raise yourself and others from the brink of death.",
                tags: ["Defensive", "Healing", "Support"],
                cost: (
                    <>
                        <UpgradeHighlight><Dycen /><Dycen /></UpgradeHighlight>
                    </>
                ),
                target: <UpgradeHighlight>Self or 1 Ally</UpgradeHighlight>,
                range: <UpgradeHighlight>Half Arena</UpgradeHighlight>,
                limit: undefined,
                content: (
                    <>
                        <p>
                            <UpgradeHighlight>At the start of a round, revive an incapacitated ally; they heal for -<Dycen /><Dycen /> HP.</UpgradeHighlight>
                        </p>
                        <p>
                            <UpgradeHighlight>You may target yourself with this art if you are incapacitated, and instead regain 1 HP.</UpgradeHighlight>
                        </p>
                    </>
                ),
            },
        },
        {
            roll: 6,
            art: {
                id: "",
                artType: "Class Upgrade Art",
                name: "Natural Inverter",
                description: "Destruction to creation, creation to destruction.",
                cost: (
                    <>
                        <UpgradeHighlight><Dycen /></UpgradeHighlight>
                    </>
                ),
                target: <UpgradeHighlight>Self</UpgradeHighlight>,
                range: <UpgradeHighlight>Self</UpgradeHighlight>,
                tags: ["Buff", "Healing", "Attack"],
                content: <p><UpgradeHighlight>Until the end of the round, multiply the result of every <Dycen /> by -1. If you roll a natural negative value on your <Dycen/>, double the damage it would deal.</UpgradeHighlight></p>,
            },
        },
    ],
    nextLabel: "Quill: Mightier than the Sword",
    nextHref: "/rulebook/resources/job-classes/quill",
};
