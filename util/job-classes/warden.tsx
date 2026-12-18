import ContentCard from "@/components/ui/ContentCard";
import { Dycen, MV } from "@/mdx-components";
import { highlightBracketedTerms, UpgradeHighlight } from "./helpers";
import type { JobClassData } from "./types";

export const WARDEN_CLASS: JobClassData = {
    name: "Warden",
    subtitle: "Wings to Shield the Flock",
    tags: ["Defensive", "Clash", "Trigger"],
    introduction: [
        <>
            Your will is iron and your resolve is absolute. You are the shield that protects your
            party from harm. Dycen augmentation has steeled your body against any attacks bosses
            throw at you. You are ready to clash the whole world. When all seems dire, your flock
            may roost easy under your <strong>Bastion Wings</strong>.
        </>,
        <>
            Wardens are seasoned bodyguards and duelists. They face danger head-on with
            Dycen-augmented wings that act as powerful barriers. They are fiercely loyal to their
            parties, and rush to protect the weak at all costs.
        </>,
    ],
    stats: {
        hp: 40,
        mv: 4,
        roleplayTraitTerms: ["Protective", "Loyal", "Guarded", "Selflessness"],
        roleplayTraitDescription: highlightBracketedTerms(
            "You are [Protective] and [Loyal] to your friends. To others, you might be quite [Guarded], using [Selflessness] as an shield to avoid personal troubles.",
        ),
    },
    classArts: [
        {
            id: "light-art",
            artType: "Light Art",
            name: "Wingshield Swipe",
            description: "You defend as naturally as you attack.",
            tags: ["Melee", "Attack", "Clash"],
            cost: <Dycen />,
            target: "1 Entity",
            range: "Melee 1",
            content: (
                <>
                    <p>Attack an entity in range, dealing <Dycen /> damage.</p>
                    <p>
                        Your next Clash gains 1 <Dycen />.
                    </p>
                </>
            ),
        },
        {
            id: "heavy-art",
            artType: "Heavy Art",
            name: "Wing Stance",
            description: "Calmly assume a stance to react against attacks.",
            tags: ["Trigger", "Attack", "Clash"],
            cost: (
                <>
                    <Dycen /> <Dycen />
                </>
            ),
            target: "Self",
            range: "Self",
            content: (
                <>
                    <p>
                        Gain the following 2 <strong>Trigger</strong> abilities for the rest of the
                        round:
                    </p>
                    <ContentCard>
                        <p>
                            <strong>Trigger</strong>: An entity moves away from you
                        </p>
                        <p>
                            Move within <strong>Melee 1</strong> of the entity&apos;s new location
                            and attack for <Dycen />
                            <Dycen />.
                        </p>
                    </ContentCard>
                    <ContentCard>
                        <p>
                            <strong>Trigger</strong>: An entity moves into Melee 1 range and attacks
                        </p>
                        <p>
                            Clash against the attack with <Dycen />
                            <Dycen />
                            <Dycen />.
                        </p>
                    </ContentCard>
                </>
            ),
        },
        {
            id: "special-art",
            artType: "Special Art",
            name: "Interception",
            description: "A steadfast protector is always there to safeguard the weak.",
            tags: ["Defensive", "Support", "Clash", "Trigger"],
            cost: <Dycen />,
            target: "1 Ally",
            range: "Half Arena",
            trigger: (
                <>
                    When an ally declares a <strong>Clash</strong>
                </>
            ),
            content: (
                <>
                    <p>
                        Rush to a Clashing ally&apos;s side to protect them. Add your{" "}
                        <strong>Clash</strong> roll to the ally&apos;s clash roll.
                    </p>
                    <p>
                        If the ally would take damage as a result of the <strong>Clash</strong>, you
                        may choose to take it instead.
                    </p>
                    <p>
                        This <strong>Clash</strong> may trigger{" "}
                        <strong>Technical Art: Passage of Wings.</strong>
                    </p>
                </>
            ),
        },
        {
            id: "technical-art",
            artType: "Technical Art",
            name: "Passage of Wings",
            description: "Wardens are masters in one-on-one duels.",
            tags: ["Clash", "Attack", "Trigger"],
            trigger: (
                <>
                    When you <strong>Clash</strong> an attack to 0 damage
                </>
            ),
            content: (
                <p>
                    If you <strong>Clash</strong> an attack to 0 damage, deal damage equal to the difference in the clash rolls to the clashed target.
                </p>
            ),
        },
        {
            id: "defensive-art",
            artType: "Defensive Art",
            name: "Bastion Wings",
            description: "Stay behind me, my wings will keep you safe.",
            tags: ["Defensive", "Field", "Clash", "Support", "Limited"],
            cost: (
                <>
                    <Dycen /> <Dycen /> <Dycen />
                </>
            ),
            target: "Self, Field",
            range: "Field, Cone 180/3",
            limit: "Once per dungeon",
            content: (
                <>
                    <p>
                        Spread your wings wide and emit a 180-degree, 3 <MV /> conical{" "}
                        <strong>Field</strong> behind you.
                    </p>
                    <p>
                        You <strong>Clash</strong> all attacks this round with <Dycen />
                        <Dycen />
                        <Dycen />
                        <Dycen />
                        <Dycen />
                        <Dycen />.
                    </p>
                    <p>
                        Allies standing in the <strong>Field</strong> behind you{" "}
                        <strong>Clash</strong> all attacks with <Dycen />
                        <Dycen />
                        <Dycen />.
                    </p>
                    <p>
                        This <strong>Clash</strong> may <strong>NOT</strong> trigger{" "}
                        <strong>Technical Art: Passage of Wings.</strong>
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
                name: "Wingshield Formation",
                tags: ["Melee", "Attack", "Clash", "Defensive", "Support"],
                content: (
                    <>
                        <p>Attack an entity in range, dealing <Dycen />.</p>
                        <p>
                            Your next Clash gains 1 <Dycen />.
                        </p>
                        <p>
                            <UpgradeHighlight>
                                Allies in a Burst 1 range gain 1 <Dycen /> for their next Clash.
                            </UpgradeHighlight>
                        </p>
                    </>
                ),
            },
        },
        {
            roll: 2,
            baseArtType: "Heavy Art",
            changes: {
                name: "Taunting Wing Stance",
                content: (
                    <>
                        <p>
                            Gain the following 2 <strong>Trigger</strong> abilities for the rest of the
                            round:
                        </p>
                        <ContentCard>
                            <p>
                                <strong>Trigger</strong>: An entity moves away from you
                            </p>
                            <p>
                                Move within <strong>Melee 1</strong> of the entity&apos;s new location
                                and attack for <Dycen />
                                <Dycen />.
                            </p>
                        </ContentCard>
                        <ContentCard>
                            <p>
                                <strong>Trigger</strong>: An entity moves into Melee 1 range and attacks
                            </p>
                            <p>
                                Clash against the attack with <Dycen />
                                <Dycen />
                                <Dycen />.
                            </p>
                        </ContentCard>
                        <p>
                            <UpgradeHighlight>
                                This stance grants you <strong> Taunt</strong> until the end of the round. <strong>Taunt</strong> will redirect many boss mechanics towards you. Any redirected attacks will be indicated alongside the Scan results.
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
                name: "Brave Interception",
                content: (
                    <>
                        <p>
                            Rush to a Clashing ally&apos;s side to protect them. Add your{" "}
                            <strong>Clash</strong> roll to the ally&apos;s clash roll.
                        </p>
                        <p>
                            If the ally would take damage as a result of the <strong>Clash</strong>, you
                            may choose to take it instead.
                        </p>
                        <p>
                            This <strong>Clash</strong> may trigger{" "}
                            <strong>Technical Art: Passage of Wings.</strong>
                        </p>
                        <p>
                            <UpgradeHighlight>
                                The ally you protect can use their <strong>Light Art</strong> for free against the target of the clash.
                            </UpgradeHighlight>
                        </p>
                    </>
                ),
            },
        },
        {
            roll: 4,
            baseArtType: "Technical Art",
            changes: {
                name: "Passage of Wings II",
                content: (
                    <>
                        <p>
                            If you <strong>Clash</strong> an attack to 0 damage, deal <UpgradeHighlight><Dycen /> damage to
                            the clashed target. Deal additional damage equal to the difference in the clash rolls.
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
                name: "Light Bastion Wings",
                limit: <UpgradeHighlight>Once per combat node</UpgradeHighlight>,
                range: <UpgradeHighlight>Field, Cone 90/2</UpgradeHighlight>,
                content: (
                    <>
                        <p>
                            Spread your wings wide and emit a <UpgradeHighlight>90-degree, 2 <MV /> cone</UpgradeHighlight>{" "}
                            <strong>Field</strong> behind you.
                        </p>
                        <p>
                            You <strong>Clash</strong> all attacks this round with <UpgradeHighlight><Dycen /><Dycen /><Dycen /></UpgradeHighlight>.
                        </p>
                        <p>
                            Allies standing in the <strong>Field</strong> behind you{" "}
                            <strong>Clash</strong> all attacks with <Dycen /><Dycen />.
                        </p>
                        <p>
                            <UpgradeHighlight>This <strong>Clash</strong> may trigger{" "}
                            <strong>Technical Art: Passage of Wings.</strong>
                            </UpgradeHighlight>
                        </p>
                    </>
                ),
            },
        },
        {
            roll: 6,
            art: {
                id: "glory-hound",
                artType: "Class Upgrade Art",
                name: "Glory Hound",
                description: "Earn renown for your heroic clashing.",
                tags: ["Passive", "Clash", "Loot"],
                content: <p><UpgradeHighlight>Passive: When you <strong>Clash</strong>, gain 1 stack of <strong>Glory</strong>. At the end of a combat node, gain 10 Crystals for each stack of <strong>Glory</strong> you have, or spend 10 Glory to pick an additional item among the loot pool.</UpgradeHighlight></p>,
            },
        },
    ],
    nextLabel: "Zephyr: Eye of the Storm",
    nextHref: "/rulebook/resources/job-classes/zephyr",
};
