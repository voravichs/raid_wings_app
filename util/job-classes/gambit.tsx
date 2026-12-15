import { Dycen } from "@/mdx-components";
import { highlightBracketedTerms } from "./helpers";
import type { JobClassData } from "./types";

export const GAMBIT_CLASS: JobClassData = {
    name: "Gambit",
    subtitle: "The Dycen is Cast",
    tags: ["Dycen", "Reroll", "Random"],
    introduction: [
        <>
            Life is full of uncertainty. The Dycen all Alates raiders hold in their hands is a
            capricious entity, dictating the fates of many without remorse. As a Gambit, you revel
            in uncertain futures, for that thrill makes life worth living. You know how to swing the
            odds in your favor when you go &quot;All In&quot; with your foes.
        </>,
        <>
            Gambits learn to harness the full capacity of Dycen. They can hold many Dycen to serve
            different purposes, and regularly play games of chance to gain an edge in battle. In
            some cases, they&apos;re viewed as thrill-seeking fools gambling away their chance of
            victory, and in other cases, they&apos;re scary clairvoyants that shift the very luck
            around them.
        </>,
    ],
    stats: {
        hp: 40,
        mv: 5,
        roleplayTrait: "Fortune/Misfortune",
        roleplayTraitTerms: ["Fortunate", "Misfortunate", "Just Happen", "Exploit"],
        roleplayTraitDescription: highlightBracketedTerms(
            "You are [Fortunate] and [Misfortunate]. Lucky and unlucky events [Just Happen] around you, and you're game to [Exploit] that luck.",
        ),
    },
    classArts: [
        {
            id: "light-art",
            artType: "Light Art",
            name: "High Roll",
            description: "You only ever roll high.",
            tags: ["Attack", "Reroll"],
            cost: <Dycen />,
            target: "1 Entity",
            range: "Half Arena",
            content: (
                <>
                    <p>Attack an entity in range, dealing <Dycen />.</p>
                    <p>
                        If any <Dycen /> rolls their minimum value, you may choose to reroll them
                        once and take the new value.
                    </p>
                </>
            ),
        },
        {
            id: "heavy-art",
            artType: "Heavy Art",
            name: "All In",
            description: "Time to put your Crystals on the table.",
            tags: ["Attack", "Random", "Reroll"],
            cost: (
                <>
                    All <Dycen />
                </>
            ),
            target: "1 Entity",
            range: "Half Arena",
            content: (
                <>
                    <p>
                        For each <Dycen /> spent, deal <Dycen />.
                    </p>
                    <p>
                        If multiple different <Dycen /> are used, gain +2 to each <Dycen /> rolled
                        for every different <Dycen /> used.
                    </p>
                    <p>
                        If any <Dycen /> rolls their minimum value, you may choose to reroll them
                        once and take the new value.
                    </p>
                </>
            ),
        },
        {
            id: "special-art",
            artType: "Special Art",
            name: "Advantage",
            description: "Roll with Advantage.",
            tags: ["Buff", "Support", "Reroll"],
            cost: <Dycen />,
            target: "Self and 1 Ally",
            range: "Half Arena",
            content: (
                <>
                    <p>
                        Grant you and another ally 1 Stack of <strong>Advantage</strong> for the
                        rest of the round.
                    </p>
                    <p>
                        Whenever any <Dycen /> are rolled, for each stack of{" "}
                        <strong>Advantage</strong>, you may roll an additional <Dycen /> and take
                        the highest value.
                    </p>
                </>
            ),
        },
        {
            id: "technical-art",
            artType: "Technical Art",
            name: "Dycen Lord",
            description: "Dycen rolling honed to perfection.",
            tags: ["Passive", "Dycen", "Random"],
            content: (
                <>
                    <p>
                        Passive: At the start of a combat node, gain a random <Dycen /> from the d20{" "}
                        <a href="/rulebook/resources/tables/dycen">Dycen Loot Table</a>. You retain
                        this <Dycen /> in your collection for the current combat node only.
                    </p>
                    <p>
                        Whenever you or another ally rolls the highest value on <Dycen /> (relative
                        to the <Dycen />, not the original dice), gain 1 <strong>Fortune</strong>.
                        When you have 10 <strong>Fortune</strong>, replace the random <Dycen /> with
                        a special <Dycen /> from the d10{" "}
                        <a href="/rulebook/resources/tables/special-dycen">
                            Special Dycen Loot Table
                        </a>{" "}
                        for the rest of the current combat node.
                    </p>
                </>
            ),
        },
        {
            id: "heavy-art",
            artType: "Defensive Art",
            name: "Duel",
            description: "Why battle when you can duel?",
            tags: ["Trigger", "Attack", "Clash", "Dycen", "Random", "Limited"],
            cost: (
                <>
                    <Dycen /> <Dycen />
                </>
            ),
            target: "1 Entity",
            range: "Half Arena",
            trigger: (
                <>
                    Upon declaring a <strong>Clash</strong>
                </>
            ),
            limit: "Once per combat node",
            content: (
                <>
                    <p>
                        When you declare a Clash, you may spend <Dycen />
                        <Dycen /> to declare a <strong>Duel</strong> instead.
                    </p>
                    <p>
                        You and the target will roll <Dycen /> to sum up to a target number of 21.
                        You may use any <Dycen /> you have stored in your collection, and your
                        target may use any <Dycen /> they have among their mechanics. Each side may
                        hit to keep rolling <Dycen />, or stand to lock in a value, until both sides
                        have stood, or one side busts by rolling over a value of 21.
                    </p>
                    <p>
                        If one side busts, the entirety of the damage is dealt. If both sides stand,
                        the side with the sum will deal the difference in damage to the other side.
                    </p>
                </>
            ),
        },
    ],
    nextLabel: "Phoenix: Mythical Vitality",
    nextHref: "/rulebook/resources/job-classes/phoenix",
};
