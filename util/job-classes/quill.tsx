import { Dycen, MV, Star } from "@/mdx-components";
import { highlightBracketedTerms } from "./helpers";
import type { JobClassData } from "./types";

export const QUILL_CLASS: JobClassData = {
    name: "Quill",
    subtitle: "Mighter than the Sword",
    tags: ["Wordsmith", "Ink", "Creative"],
    introduction: [
        <>
            You&apos;re not like the other Alates raiders. Dycen augmentation on your own body was
            never your style. Your trusty Penspear is far mightier, and benefits from your astute
            intellect. You are a wordsmith that will carry out the will of the Dream with the
            destructive power of the <strong>Written Word</strong>.
        </>,
        <>
            Quills are the only job class that makes use of a weapon, the Dycen-powered Penspear,
            that allows words to come to life. With special <strong>Ink</strong> in their
            Penspears, they can conjure anything they desire onto the battlefield using words. The
            sky&apos;s the limit with the power of Wordsmithing.
        </>,
    ],
    stats: {
        hp: 40,
        mv: 5,
        roleplayTrait: "Smarty Pants",
        roleplayTraitTerms: ["Intellectual", "Creative", "Snob", "Dungeon Lore"],
        roleplayTraitDescription: (
            <>
                <p>
                    Um, <em>actually</em>, you prefer to be called an{" "}
                    {highlightBracketedTerms("[Intellectual]")}.
                </p>
                <p>
                    {highlightBracketedTerms(
                        "You are [Creative], perhaps a little bit of a [Snob]. You've read up on [Dungeon Lore].",
                    )}
                </p>
            </>
        ),
    },
    classArts: [
        {
            id: "light-art",
            artType: "Light Art",
            name: "Penspear Thrust",
            description: "Your blood will work as Ink.",
            tags: ["Melee", "Attack", "Ink"],
            cost: (
                <>
                    <Dycen />
                </>
            ),
            target: "1 Entity",
            range: "Melee 2",
            content: (
                <>
                    <p>
                        Attack an entity in <strong>Melee 2</strong> range, dealing <Dycen />.
                    </p>
                    <p>
                        Recover <Dycen /> <strong>Ink</strong>.
                    </p>
                </>
            ),
        },
        {
            id: "heavy-art",
            artType: "Heavy Art",
            name: "Written Word",
            description: "Let your creativity come to life.",
            tags: ["Wordsmith", "Ink", "Creative"],
            cost: <Star />,
            target: <Star />,
            range: <Star />,
            content: (
                <>
                    <p>
                        Spend <strong>Ink</strong> to spell out a word that has an effect in combat.
                    </p>
                    <p>
                        The word costs 1 <Dycen /> for every 3 alphabetical characters,{" "}
                        <em>rounded up</em>. This means 1-3 characters cost 1 <Dycen />, 4-6 cost 2{" "}
                        <Dycen />, 7-9 cost 3 <Dycen />, and so on. The target, range, and effects
                        of the word will be up to the GM to judge, and will be proportional to the
                        length and creativity of the word. The effect can do the following, but is
                        not limited to:
                    </p>
                    <ul>
                        <li>
                            Dealing <Dycen /> damage to an entity
                        </li>
                        <li>Healing or Reviving allies</li>
                        <li>
                            Granting <Dycen />, <MV />, or job class resources
                        </li>
                        <li>Scanning the boss mechanics</li>
                        <li>Summoning temporary allies or environmental entities</li>
                    </ul>
                    <p>
                        This effect cannot overlap with the effects of the{" "}
                        <strong>Special Art: Tag Thief</strong> or{" "}
                        <strong>Defensive Art: Word Wall</strong>.
                    </p>
                </>
            ),
        },
        {
            id: "special-art",
            artType: "Special Art",
            name: "Tag Thief",
            description: "That's my telegraph now.",
            tags: ["Creative", "Buff", "Debuff", "Limited"],
            cost: (
                <>
                    <Dycen /> <Dycen />
                </>
            ),
            target: "1 Enemy",
            range: "Full Arena",
            limit: "Once per combat node",
            content: (
                <p>
                    Target a tag known from Scanning on an enemy boss. Remove that tag and gain a
                    buff related to the tag at the GM&apos;s discretion.
                </p>
            ),
        },
        {
            id: "technical-art",
            artType: "Technical Art",
            name: "Inkwell",
            description: "Your precious, limited Ink used for wordsmithing.",
            tags: ["Passive", "Ink"],
            content: (
                <>
                    <p>
                        Passive: At the start of battle, regain 20 <strong>Ink</strong>.
                    </p>
                    <p>
                        Each unit of Ink represents an alphabetical character used in{" "}
                        <strong>Wordsmith</strong> actions.
                    </p>
                </>
            ),
        },
        {
            id: "defensive-art",
            artType: "Defensive Art",
            name: "Word Wall",
            description: "Sticks and stones may break my wings, but words will keep me alive.",
            tags: ["Defensive", "Clash", "Wordsmith", "Ink"],
            content: (
                <>
                    <p>
                        When you would take damage from a boss mechanic, you may spend{" "}
                        <strong>Ink</strong> to <strong>Clash</strong> instead of <Dycen />.
                    </p>
                    <p>
                        Every 3 alphabetical characters, <em>rounded down</em>, contributes 1{" "}
                        <Dycen /> to the <strong>Clash</strong>.
                    </p>
                </>
            ),
        },
    ],
    nextLabel: "Warden: Wings to Shield the Flock",
    nextHref: "/rulebook/resources/job-classes/warden",
};
