import { Dycen, MV, Star } from "@/mdx-components";
import { highlightBracketedTerms, UpgradeHighlight } from "./helpers";
import type { JobClassData } from "./types";

export const ASTRA_CLASS: JobClassData = {
    name: "Astra",
    subtitle: "The Shooting Star",
    tags: ["Melee", "Movement", "Flying"],
    introduction: [
        <>
            In the heat of battle, you are the one that still dares to take flight. You are a star
            on the battlefield, your party&apos;s beacon of light. And when enemies dare look up at
            your brillance, you can hit them with a deadly <strong>Astral Kick.</strong>
        </>,
        <>
            An Astra aims for true martial brilliance. With the help of Dycen augmentation, they
            train their wings and legs to perfection. Astras are known for their stellar drop kicks
            from on high that pierce through the thickest of enemy armour. With their enhanced
            flight and movement, they fly gracefully across the battlefield alongside their allies.
        </>,
    ],
    stats: {
        hp: 30,
        mv: 6,
        roleplayTraitTerms: ["Star", "Inspire", "Light the Way", "Head in the Clouds"],
        roleplayTraitDescription: highlightBracketedTerms(
            "You are a [Star]. You [Inspire] others and your wings [Light the Way]. Just don't forget your [Head in the Clouds].",
        ),
    },
    classArts: [
        {
            id: "light-art",
            artType: "Light Art",
            name: "Vault",
            description: "Kick off a target to gain height.",
            tags: ["Melee", "Attack", "Movement", "Flying"],
            cost: <Dycen />,
            target: "1 entity",
            range: "Melee 1",
            content: (
                <>
                    <p>
                        Attack an entity in <strong>Melee 1</strong> range, dealing <Dycen /> damage.
                    </p>
                    <p>This may target an entity at 1 height level above or below.</p>
                    <p>
                        You may <strong>Ascend 1</strong> or <strong>Descend 1</strong> for free.
                    </p>
                </>
            ),
        },
        {
            id: "heavy-art",
            artType: "Heavy Art",
            name: "Astral Kick",
            description: "Unleash the power of a shooting star.",
            tags: ["Ranged", "AoE", "Attack", "Movement", "Flying", "Limited"],
            cost: (
                <>
                    <Dycen /> <Dycen />, All <MV />
                </>
            ),
            target: "1 Entity, Burst 1",
            range: "Half Arena, ignores height limits",
            limit: "Once per turn",
            content: (
                <>
                    <p>
                        Move into <strong>Melee 1</strong> range of the targeted entity and attack
                        them in a <strong>Burst 1</strong> area for <Dycen />
                        <Dycen /> damage. Gain additional +1 damage per <MV /> spent.
                    </p>
                    <p>
                        If you are at a higher height level than the target, deal <Dycen /> damage to you
                        and the target for every height level difference.
                    </p>
                </>
            ),
        },
        {
            id: "special-art",
            artType: "Special Art",
            name: "Tailwind",
            description: "Your flight inspires others to action.",
            tags: ["Ranged", "Buff", "Movement", "Limited"],
            cost: (
                <>
                    <Dycen /> <Dycen />
                </>
            ),
            target: "Self and 2 Allies",
            range: "Half Arena",
            limit: "Once per turn",
            content: (
                <>
                    <p>
                        You and 2 other allies each gain +<Dycen /> additional <MV />.
                    </p>
                    <p>
                        This does <strong>not</strong> count as a <strong>Dodge</strong> action.
                    </p>
                </>
            ),
        },
        {
            id: "technical-art",
            artType: "Technical Art",
            name: "Stellar Flight",
            description: "Stars belong in the skies.",
            tags: ["Passive", "Movement"],
            content: (
                <>
                    <p>
                        Passive: -2 on any <strong>Clash</strong> rolls made at height level 0.
                    </p>
                    <p>
                        At the start of every turn, gain <MV /> equal to your current height level.
                    </p>
                </>
            ),
        },
        {
            id: "defensive-art",
            artType: "Defensive Art",
            name: "Rescue",
            description: "Get you and someone else out of danger.",
            tags: ["Trigger", "Dodge", "Movement", "Support"],
            cost: <Star />,
            target: "1 Ally",
            range: "Melee 2",
            trigger: (
                <>
                    When you have taken the <strong>Dodge</strong> action, you are dodging and
                    attack, and you are adjacent to an ally
                </>
            ),
            content: (
                <>
                    <p>
                        When you are Dodging an enemy attack, you may share your <MV /> with a
                        nearby ally.
                    </p>
                    <p>
                        That ally may Dodge as if they had used the <strong>Dodge</strong> action.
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
                name: "Great Vault",
                range: <UpgradeHighlight>Melee 2</UpgradeHighlight>,
                content: (
                    <>
                        <p>Attack an entity in <UpgradeHighlight>Melee 2</UpgradeHighlight> range, dealing <Dycen /> damage.</p>
                        <p>This may target an entity at <UpgradeHighlight>2 height levels</UpgradeHighlight> above or below.</p>
                        <p>You may <UpgradeHighlight>Ascend 2 or Descend 2</UpgradeHighlight> for free.</p>
                    </>
                ),
            },
        },
        {
            roll: 2,
            baseArtType: "Heavy Art",
            changes: {
                name: "Astral Dropkick",
                range: <><UpgradeHighlight>Full Arena</UpgradeHighlight>, ignores height limits</>,
                content: (
                    <>
                        <p>
                            Move into <strong>Melee 1</strong> range of the targeted entity and attack
                            them in a <strong>Burst 1</strong> area for <Dycen /><Dycen />
                            {" "}<UpgradeHighlight>+ <Dycen /></UpgradeHighlight> damage. Gain <UpgradeHighlight>+2</UpgradeHighlight> damage for each <MV /> spent.
                        </p>
                        <p>
                            If you are at a higher height level than the target,{" "}
                            <UpgradeHighlight>deal +<Dycen /> to the target</UpgradeHighlight> for every height level difference.
                        </p>
                        <p><UpgradeHighlight>After attacking, return to your starting height.</UpgradeHighlight></p>
                    </>
                ),
            },
        },
        {
            roll: 3,
            baseArtType: "Special Art",
            changes: {
                name: "Dodging Tailwind",
                content: (
                    <>
                        <p><UpgradeHighlight>You and those 2 allies may take the <strong>Dodge</strong> action.</UpgradeHighlight></p>
                    </>
                ),
            },
        },
        {
            roll: 4,
            baseArtType: "Technical Art",
            changes: {
                name: "Stellar Soar",
                content: (
                    <>
                        <p>At the start of every turn, gain <MV /> equal to your current height level.</p>
                        <p><UpgradeHighlight>While at the maximum height level of the arena, gain <Dycen /> at the start of the round.</UpgradeHighlight></p>
                    </>
                ),
            },
        },
        {
            roll: 5,
            baseArtType: "Defensive Art",
            changes: {
                name: "Daring Rescue",
                range: <UpgradeHighlight>Half Arena</UpgradeHighlight>,
                content: (
                    <>
                        <p>
                            When you are Dodging an enemy attack,{" "}
                            <UpgradeHighlight>an ally in range gains <MV /> equal to your current <MV />.</UpgradeHighlight>
                        </p>
                        <p>That ally may Dodge as if they had used the <strong>Dodge</strong> action.</p>
                    </>
                ),
            },
        },
        {
            roll: 6,
            art: {
                id: "perfect-dodge",
                artType: "Class Upgrade Art",
                name: "Perfect Dodge",
                description: "Nice backflip!",
                tags: ["Passive", "Movement", "Dodge"],
                content: <p><UpgradeHighlight>Passive: When using the <strong>Dodge</strong> action, roll an additional <Dycen />.</UpgradeHighlight></p>,
            },
        },
    ],
    nextLabel: "Gambit: The Dycen is Cast",
    nextHref: "/rulebook/resources/job-classes/gambit",
};
