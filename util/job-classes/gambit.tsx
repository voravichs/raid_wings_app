import { Dycen } from "@/mdx-components";
import { highlightBracketedTerms, UpgradeHighlight } from "./helpers";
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
            odds in your favor when you go &quot;All In&quot; on your foes.
        </>,
        <>
            Gambits learn to harness the full capacity of Dycen. They can hold many Dycen to serve
            different purposes, and regularly play games of chance to gain an edge in battle. In
            some cases, they&apos;re viewed as thrill-seeking fools gambling away their chance of
            victory, and in other cases, they&apos;re unpredictable clairvoyants that shift the very luck
            around them.
        </>,
    ],
    stats: {
        hp: 30,
        mv: 5,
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
                    <p>Attack an entity in range, dealing <Dycen /> damage.</p>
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
                        For each <Dycen /> spent, deal <Dycen /> damage.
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
                        <strong>Advantage</strong>: Whenever any <Dycen /> are rolled, for each stack of{" "}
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
            name: "Shuffle",
            description: "Swap your Dycen with another.",
            tags: ["Trigger", "Clash", "Dycen", "Random", "Limited"],
            cost: (
                <>
                    <Dycen />
                </>
            ),
            target: "1 Entity",
            range: "Half Arena",
            trigger: (
                <>
                    Upon any <strong>Clash</strong> declaration for you or another ally
                </>
            ),
            limit: "Once per Dycen owned",
            content: (
                <>
                    <p>
                        When a clash is declared for you or another ally, you may spend a <Dycen/> to replace the opponent's <Dycen/> with one <Dycen/> of yours for the duration of the clash.
                    </p>
                    <p>
                        All <Dycen/> involved in the clash, including multiple <Dycen/> in the same damage roll, are replaced with your single <Dycen/>. 
                    </p>
                    <p>
                        You may use this art once per Dycen you own. Any new <Dycen/> gained during battle, such as those gained through <strong>Technical Art: Dycen Lord</strong>, may also be used with this art.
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
                name: "Highest Roll",
                content: (
                    <>
                        <p>Attack an entity in range, dealing <Dycen /><UpgradeHighlight><Dycen/></UpgradeHighlight> damage.</p>
                        <p><UpgradeHighlight>Gain the effects of <strong>Advantage</strong> for the rest of the round.</UpgradeHighlight></p>
                    </>
                ),
            },
        },
        {
            roll: 2,
            baseArtType: "Heavy Art",
            changes: {
                name: "Everyone, All In",
                content: (
                    <>
                        <p>For each <Dycen /> spent, deal <Dycen />.</p>
                        <p>If multiple different <Dycen /> are used, gain +2 to each <Dycen /> rolled for every different <Dycen /> used.</p>
                        <p>If any <Dycen /> rolls their minimum value, you may choose to reroll them once and take the new value.</p>
                        <p>
                            <UpgradeHighlight>
                                When you use this skill, you may use <Dycen /> and <Dycen /> values from any other party member. If permitted, you spend other allies' <Dycen /> as if they were your own.
                                Gain +2 to each <Dycen /> roll for each other party member&apos;s <Dycen /> used.
                            </UpgradeHighlight>
                        </p>
                    </>
                ),
            },
        },
        {
            roll: 3,
            baseArtType: "Special Art",
            changes: {
                name: "Double Advantage",
                target: <UpgradeHighlight>Self and 2 Allies</UpgradeHighlight>,
                content: (
                    <>
                        <p>Grant you and <UpgradeHighlight>2 other party members 2 Stacks</UpgradeHighlight> of <strong>Advantage</strong> for the rest of the round.</p>
                        <p>
                            <strong>Advantage</strong>: Whenever any <Dycen /> are rolled, for each stack of{" "}
                            <strong>Advantage</strong>, you may roll an additional <Dycen /> and take
                            the highest value.
                        </p>
                    </>
                ),
            },
        },
        {
            roll: 4,
            baseArtType: "Technical Art",
            changes: {
                name: "Dycen King",
                content: (
                    <>
                        <p>
                            Passive: At the start of a combat node,{" "}
                            <UpgradeHighlight>automatically roll from the <a href="/rulebook/resources/tables/special-dycen">Special <Dycen /> Loot Table</a></UpgradeHighlight>.
                            You retain this <Dycen /> in your collection for the current combat node only.
                        </p>
                        <p>
                            Whenever you or another ally rolls the highest value on <Dycen /> (relative
                            to the <Dycen />, not the original dice), gain 1 <strong>Fortune</strong>.
                            When you have 10 <strong>Fortune</strong>,{" "}
                            <UpgradeHighlight>gain a second special <Dycen /></UpgradeHighlight> for the rest of the current combat node.
                        </p>
                    </>
                ),
            },
        },
        {
            roll: 5,
            baseArtType: "Defensive Art",
            changes: {
                name: "Flip the Table",
                range: <UpgradeHighlight>Full Arena</UpgradeHighlight>,
                content: (
                    <>
                        <p>
                            When a clash is declared for you or another ally, you may replace the opponent's <Dycen/> with one <Dycen/> of yours for the duration of the clash. <UpgradeHighlight>Then, you or the ally may clash against it using one of the opponent's <Dycen/>, without spending additional <Dycen/> to clash.</UpgradeHighlight>
                        </p>
                        <p>
                            All <Dycen/> involved in the clash, including multiple <Dycen/> in the same damage roll, are replaced with your single <Dycen/> <UpgradeHighlight>and the opponent's <Dycen/> that you will use to clash.</UpgradeHighlight>
                        </p>
                        <p>
                            You may use this art once per Dycen you own. Any new <Dycen/> gained during battle, such as those gained through <strong>Technical Art: Dycen Lord</strong>, may also be used with this art.
                        </p>
                    </>
                ),
            },
        },
        {
            roll: 6,
            art: {
                id: "rigged",
                artType: "Class Upgrade Art",
                name: "Rigged",
                description: "The odds are ever in your favor.",
                tags: ["Passive"],
                content: <p><UpgradeHighlight>Passive: When you spend <strong>Advantage</strong>, you can instantly take any value available on the <Dycen /> without rolling.</UpgradeHighlight></p>,
            },
        },
    ],
    nextLabel: "Phoenix: Mythical Vitality",
    nextHref: "/rulebook/resources/job-classes/phoenix",
};
