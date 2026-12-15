import ContentCard from "@/components/ui/ContentCard";
import { Dycen, MV } from "@/mdx-components";
import { highlightBracketedTerms } from "./helpers";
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
            Dycen-augemented wings that act as powerful barriers. They are fiercly loyal to their
            parties, and rush to protect the weak at all costs.
        </>,
    ],
    stats: {
        hp: 50,
        mv: 4,
        roleplayTrait: "Defensive",
        roleplayTraitTerms: ["Protective", "Loyal", "Guarded", "Selflessness"],
        roleplayTraitDescription: highlightBracketedTerms(
            "You are [Protective] and [Loyal] to your friends. To others, you might be quite [Guarded], using [Selflessness] as an excuse to avoid personal troubles.",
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
                    <p>Attack an entity in range, dealing <Dycen />.</p>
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
                    If you <strong>Clash</strong> an attack to 0 damage, deal <Dycen /> damage to
                    the clashed target.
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
            range: "Field, Cone 90/3",
            limit: "Once per dungeon",
            content: (
                <>
                    <p>
                        Spread your wings wide and emit a 90 degree, 3 <MV /> conal{" "}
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
                </>
            ),
        },
    ],
    nextLabel: "Zephyr: Eye of the Storm",
    nextHref: "/rulebook/resources/job-classes/zephyr",
};
