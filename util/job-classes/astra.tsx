import { Dycen, MV, Star } from "@/mdx-components";
import { highlightBracketedTerms } from "./helpers";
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
        hp: 40,
        mv: 6,
        roleplayTrait: "Etoile",
        roleplayTraitTerms: ["Star", "Inspire", "Light the Way", "Earhtly Attachments"],
        roleplayTraitDescription: highlightBracketedTerms(
            "You are a [Star]. You [Inspire] others and your wings [Light the Way]. Just don't forget your [Earhtly Attachments] while you're flying.",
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
                        Attack an entity in <strong>Melee 1</strong> range, dealing <Dycen />.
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
                        <Dycen /> + 1 for each <MV /> spent.
                    </p>
                    <p>
                        If you are at a higher height level than the target, deal +<Dycen /> to you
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
            content: (
                <>
                    <p className="text-center">
                        <strong>Limit</strong>: Once per turn
                    </p>
                    <p>
                        You and 2 other allies you gain <Dycen /> additional <MV />.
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
                        At the start of every turn, gain +<MV /> equal to your current height level.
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
    nextLabel: "Gambit: The Dycen is Cast",
    nextHref: "/rulebook/resources/job-classes/gambit",
};
