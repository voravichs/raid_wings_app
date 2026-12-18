import { Dycen, MV, Star } from "@/mdx-components";
import { highlightBracketedTerms, UpgradeHighlight } from "./helpers";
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
            you can finally unleash a <strong>Squall</strong> on the battlefield.
        </>,
        <>
            Zephyrs seek both peace and destruction within battle. Their minds are honed to pick up
            and control small wind currents using deliberate motions of their wings. These winds can
            be pockets of calm for them and allies, or wreak havoc as tempests for their enemies.
        </>,
    ],
    stats: {
        hp: 25,
        mv: 5,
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
                    <p>Attack an entity in range, dealing <Dycen /> damage.</p>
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
            name: "Squall",
            description: "Unleash all that pressure within you into a veritable storm.",
            tags: ["Attack", "AoE", "Spend"],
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
                        for every 2 <strong>Calm</strong> spent, add +<Dycen /> to the damage.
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
            description: "Return to your stormy nest.",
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
                        Gain 1 <strong>Calm</strong>.
                    </p>
                    <p>
                        When you are Dodging an enemy attack, you may return to an existing{" "}
                        <strong>Storm&apos;s Eye</strong> <strong>Field</strong>.
                    </p>
                    <p>
                        You may move into any space occupied by the Burst 1 area of the{" "}
                        <strong>Field</strong>.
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
                name: "Migration",
                tags: ["Forced Movement", "Gain"],
                cost: <><Dycen /> + <UpgradeHighlight><Star/></UpgradeHighlight></>,
                target: "1 Entity",
                range: "Full Arena",
                content: (
                    <>
                        <p>
                            <strong>Force Move</strong> the entity <UpgradeHighlight><MV /><MV /></UpgradeHighlight> away from you.
                        </p>
                        <p>
                            If performed within a <strong>Storm&apos;s Eye</strong>{" "}
                            <strong>Field</strong>, gain <UpgradeHighlight>2 <strong>Calm</strong></UpgradeHighlight>.
                        </p>
                        <p>
                            <UpgradeHighlight>As part of this action, you may spend <MV/> to move you and your <strong>Storm&apos;s Eye Field</strong> to a new location.</UpgradeHighlight>.
                        </p>
                    </>
                ),
            },
        },
        {
            roll: 2,
            baseArtType: "Heavy Art",
            changes: {
                name: "Hurricane",
                target: "Ring 1/6, High 3, centered on self",
                cost: (
                    <>
                        <Dycen /> <Dycen /> and 2 <strong>Calm</strong>
                    </>
                ),
                content: (
                    <>
                        <p>
                            <UpgradeHighlight>Unleash a massive hurricane on the battlefield</UpgradeHighlight>, dealing <UpgradeHighlight><Dycen />
                            <Dycen />
                            <Dycen />
                            <Dycen /></UpgradeHighlight>.
                        </p>
                        <p>
                            You may spend additional <strong>Calm</strong> beyond the original cost,
                            for every <UpgradeHighlight>1 <strong>Calm</strong></UpgradeHighlight> spent, add +<Dycen /> to the damage.
                        </p>
                    </>
                ),
            },
        },
        {
            roll: 3,
            baseArtType: "Special Art",
            changes: {
                name: "Perpetual Updraft",
                content: (
                    <>
                        <p>
                            When your allies stand in the <strong>Storm&apos;s Eye</strong>{" "}
                            <strong>Field</strong>, they may <strong>Ascend 1</strong> and{" "}
                            <strong>Descend 1</strong> for free.
                        </p>
                        <p>
                            <UpgradeHighlight> Whenever this effect occurs, gain 1 <strong>Calm</strong></UpgradeHighlight>.
                        </p>
                        <p>
                            <UpgradeHighlight> If all other allies have used the effect of this art, gain 1 <strong>Calm</strong> and heal yourself for -<Dycen/> HP.</UpgradeHighlight>.
                        </p>
                    </>
                ),
            },
        },
        {
            roll: 4,
            baseArtType: "Technical Art",
            changes: {
                name: "Storm's Vigil",
                content: (
                    <>
                        <p>
                            Create a <UpgradeHighlight>Burst 2, High 1</UpgradeHighlight> <strong>Field</strong> at your current location and height
                            level. This <strong>Field</strong> persists between rounds. If you use this
                            action again, the existing <strong>Field</strong> is removed and moved to
                            your new location.
                        </p>
                        <p>
                            When you start your turn in this field, gain 1 <Dycen /> and 1{" "}
                            <strong>Calm</strong>.
                        </p>
                        <p>
                            <UpgradeHighlight> If an enemy enters this field, you may use your Light Art against them for free.</UpgradeHighlight>
                        </p>
                        <p>
                            <UpgradeHighlight> You and all allies in this field gain +2 to Clash rolls.</UpgradeHighlight>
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
        },
        {
            roll: 5,
            baseArtType: "Defensive Art",
            changes: {
                name: "Migratory Storm Roost",
                content: (
                    <>
                        <p>
                            Gain <UpgradeHighlight>2 <strong>Calm</strong></UpgradeHighlight>.
                        </p>
                        <p>
                            When you are Dodging an enemy attack, you may return to an existing{" "}
                            <strong>Storm&apos;s Eye</strong> <strong>Field</strong>.
                        </p>
                        <p>
                            You may move into any space occupied by the Burst 1 area of the{" "}
                            <strong>Field</strong>.
                        </p>
                        <p>
                            <UpgradeHighlight> You may also move next to an ally, and move your <strong>Storm&apos;s Eye</strong> <strong>Field</strong> to your new location.</UpgradeHighlight>
                        </p>
                    </>
                ),
            },
        },
        {
            roll: 6,
            art: {
                id: "sky-lines",
                artType: "Class Upgrade Art",
                name: "Sky Lines",
                description: "You and your Storm's Eye are perfect where they are.",
                tags: ["Passive", "Field", "AoE"],
                content: <p><UpgradeHighlight>Passive: If you don't move out of your strong <strong>Storm&apos;s Eye Field</strong> during your turn, at the start of the next turn, grow the size of the field by 1.</UpgradeHighlight></p>,
            },
        },
    ],
    nextLabel: "Tables",
    nextHref: "/rulebook/resources/tables",
};
