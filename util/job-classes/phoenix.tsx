import { Dycen, Star } from "@/mdx-components";
import { highlightBracketedTerms } from "./helpers";
import type { JobClassData } from "./types";

export const PHOENIX_CLASS: JobClassData = {
    name: "Phoenix",
    subtitle: "Mythical Vitality",
    tags: ["Healing", "Self-Damage", "Explosion"],
    introduction: [
        <>
            The Dream speaks of a mythical Avia that comes back to life. You embody this myth to
            its fullest, channeling your Dycen into flames that burn your very life away. And when
            the wick of your life runs out, your enemies will witness your glorious{" "}
            <strong>Resurrection</strong>.
        </>,
        <>
            A Phoenix need not be an Avia, other Wingkin can aspire to live up to the myth.
            Phoenixes train intensively and recklessly on the brink of death to perfect their famed
            second wind in battle. When they are skilled enough, Dycen augmentation can form fiery
            Avia wings that and harm and heal. Some may call you reckless, but you know that nothing
            can be gained without braving the flames first.
        </>,
    ],
    stats: {
        hp: 30,
        mv: 5,
        roleplayTrait: "Burning Heart",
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
            range: "Half Arena",
            content: (
                <>
                    <p>Attack an entity in range, dealing <Dycen />.</p>
                    <p>Heal yourself for <Dycen />.</p>
                </>
            ),
        },
        {
            id: "heavy-art",
            artType: "Heavy Art",
            name: "Overheat",
            description: "Gather your flames inside yourself and explode!",
            tags: ["Attack", "Self-Damage", "AoE", "Explosion"],
            cost: <Star />,
            target: "Self, Burst 2",
            range: "Self",
            content: (
                <>
                    <p>
                        Spend any number of <Dycen />. Deal that much <Dycen /> to yourself and to
                        any entity within Burst 2. If the self-damage reduces your HP to below half
                        or to 0, deal an additional <Dycen />
                        <Dycen />.
                    </p>
                    <p>
                        If you have <strong>Second Life</strong>, deal 1 less <Dycen /> to yourself
                        while dealing the same amount of <Dycen /> as damage.
                    </p>
                </>
            ),
        },
        {
            id: "defensive-art",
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
            range: "Self or Half Arena",
            content: (
                <>
                    <p>
                        You may target yourself or an ally with a Phoenix feather that burns
                        briefly, but seal wounds.
                    </p>
                    <p>
                        Deal <strong>your</strong> <Dycen /> damage to the target, and the target
                        may heal for <Dycen />
                        <Dycen /> using <strong>their own</strong> <Dycen />.
                    </p>
                    <p>
                        If you have <strong>Second Life</strong>, targets heal an additional{" "}
                        <Dycen />.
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
                        <strong>Second Life</strong>, heal yourself for <Dycen />.
                    </p>
                    <p>
                        When you drop 0 HP for the first time, you do not become incapacitated, and
                        cannot be revived with a Revival Bean. Instead, at the start of the next
                        round, restore yourself to full HP and explode in a Burst 2 around you for{" "}
                        <Dycen />, and gain the <strong>Second Life</strong> status effect.
                    </p>
                    <p>Upon dropping to 0 HP again, you will become incapcacitated normally.</p>
                </>
            ),
        },
        {
            id: "special-art",
            artType: "Defensive Art",
            name: "Phoenix Down",
            description: "Your life-giving wings keep you safe.",
            tags: ["Defensive", "Healing", "Support", "Limited"],
            limit: "Once per combat node",
            content: (
                <>
                    <p>
                        When you would fall to 0 HP, you may choose to live at 1 HP instead and
                        regain <Dycen /> health.
                    </p>
                    <p>
                        If you have <strong>Second Life</strong>, regain an additional <Dycen />.
                    </p>
                </>
            ),
        },
    ],
    nextLabel: "Quill: Mightier than the Sword",
    nextHref: "/rulebook/resources/job-classes/quill",
};
