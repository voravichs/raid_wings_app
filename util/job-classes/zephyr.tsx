import { Dycen, MV } from "@/mdx-components";
import { highlightBracketedTerms } from "./helpers";
import type { JobClassData } from "./types";

export const ZEPHYR_CLASS: JobClassData = {
    name: "Zephyr",
    subtitle: "Eye of the Storm",
    tags: ["Field", "Gain", "Spend"],
    introduction: [
        <>
            In the midst of a fight, you&apos;re always searching a pocket of calm. A place where no
            enemies or even allies can disturb your train of thought. Your Dycen augmentation
            focuses your mind, so that you may control the winds themselves swirling around you.
            Once you&apos;ve found true peace, and settled in the <strong>Storm&apos;s Eye</strong>,
            you can finally unleash a <strong>Hurricane</strong> on the battlefield.
        </>,
        <>
            Zephyrs seek both peace and destruction within battle. Their minds are honed to pick up
            and control small wind currents using deliberate motions of their wings. These winds can
            be pockets of calm for them and allies, or wreak havoc as tempests for their enemies.
        </>,
    ],
    stats: {
        hp: 35,
        mv: 5,
        roleplayTrait: "Comfort Zone",
        roleplayTraitTerms: ["Comfort Zone", "Calm", "Focused", "Stationary"],
        roleplayTraitDescription: highlightBracketedTerms(
            "Staying inside the [Comfort Zone] that is your Storm's Eye helps you be [Calm] and [Focused]. However, being too [Stationary] in life isn't always the best idea.",
        ),
    },
    classArts: [
        {
            id: "light-art",
            artType: "Light Art",
            name: "Burst of Wind",
            description: "Blow them away with a gust.",
            tags: ["Attack", "Forced Movement", "Gain"],
            cost: <Dycen />,
            target: "1 Entity",
            range: "Full Arena",
            content: (
                <>
                    <p>Attack an entity in range, dealing <Dycen />.</p>
                    <p>
                        <strong>Force Move</strong> the entity 1 <MV /> away from you.
                    </p>
                    <p>
                        If performed within a <strong>Storm&apos;s Eye</strong>{" "}
                        <strong>Field</strong>, gain 1 <strong>Calm</strong>.
                    </p>
                </>
            ),
        },
        {
            id: "heavy-art",
            artType: "Heavy Art",
            name: "Hurricane",
            description: "Unleash all that pressure within you into a vertiable storm.",
            tags: ["Atack", "AoE", "Spend"],
            cost: (
                <>
                    <Dycen /> <Dycen /> <Dycen /> and 4 <strong>Calm</strong>
                </>
            ),
            target: "1 Entity, Line 1/12",
            range: "Full Arena",
            content: (
                <>
                    <p>
                        Fire a devastating burst of wind at the target, dealing <Dycen />
                        <Dycen />
                        <Dycen />
                        <Dycen />
                        <Dycen />
                        <Dycen />.
                    </p>
                    <p>
                        You may spend additional <strong>Calm</strong> beyond the original cost,
                        for every 2 <strong>Calm</strong> spent, add 1 <Dycen />,
                    </p>
                </>
            ),
        },
        {
            id: "special-art",
            artType: "Special Art",
            name: "Updraft",
            description: "Your storm lifts up your allies.",
            tags: ["Passive", "Support", "Movement", "Gain"],
            content: (
                <>
                    <p>
                        When your allies stand in the <strong>Storm&apos;s Eye</strong>{" "}
                        <strong>Field</strong>, they may <strong>Ascend 1</strong> and{" "}
                        <strong>Descend 1</strong> for free.
                    </p>
                    <p>
                        Whenever this effect occurs, gain 2 <strong>Calm</strong>, once per round.
                    </p>
                </>
            ),
        },
        {
            id: "technical-art",
            artType: "Technical Art",
            name: "Storm's Eye",
            description: "A safe space you'd rather not leave.",
            tags: ["Field", "Buff", "Gain"],
            cost: <Dycen />,
            target: "Self, Field",
            range: "Field, Burst 1",
            content: (
                <>
                    <p>
                        Create a Burst 1 <strong>Field</strong> at your current location and height
                        level. This <strong>Field</strong> persists between rounds. If you use this
                        action again, the existing <strong>Field</strong> is removed and moved to
                        your new location.
                    </p>
                    <p>
                        When you start your turn in this field, gain 1 <Dycen /> and 1{" "}
                        <strong>Calm</strong>.
                    </p>
                    <p>
                        If you end your turn with <MV />
                        <MV />
                        <MV />
                        <MV />
                        <MV /> or more, gain 2 <strong>Calm</strong>.
                    </p>
                </>
            ),
        },
        {
            id: "defensive-art",
            artType: "Defensive Art",
            name: "Storm Roost",
            description: "Return to stormy nest.",
            tags: ["Trigger", "Dodge", "Movement"],
            cost: (
                <>
                    <MV />
                    <MV />
                    <MV />
                    <MV />
                    <MV />
                </>
            ),
            target: "Self",
            range: "Self",
            trigger: (
                <>
                    When you have taken the <strong>Dodge</strong> action, and you are dodging an
                    attack
                </>
            ),
            content: (
                <>
                    <p>
                        When you are Dodging an enemy attack, you may return to an existing{" "}
                        <strong>Storm&apos;s Eye</strong> <strong>Field</strong>.
                    </p>
                    <p>
                        You may move into any space occupied by the Burst 1 area of the{" "}
                        <strong>Field</strong>.
                    </p>
                    <p>
                        Gain 1 <strong>Calm</strong>.
                    </p>
                </>
            ),
        },
    ],
    nextLabel: "Generating Dungeons",
    nextHref: "/rulebook/resources/generating-dungeons",
};
