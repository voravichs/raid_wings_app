import { Dycen, MV, Star } from "@/mdx-components";
import { highlightBracketedTerms, UpgradeHighlight } from "./helpers";
import type { JobClassData } from "./types";

export const QUILL_CLASS: JobClassData = {
    name: "Quill",
    subtitle: "Mighter than the Sword",
    tags: ["Wordsmith", "Ink", "Creative"],
    introduction: [
        <>
            You&apos;re not like the other Alates raiders, Dycen augmentation on your own body was
            never your style. Your trusty Penspear is far mightier, and benefits from your astute
            intellect to boot. You are a wordsmith that will carry out the will of the Dream with the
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
        hp: 30,
        mv: 5,
        roleplayTraitTerms: ["Intellectual", "Creative", "Snob", "Dungeon Lore"],
        roleplayTraitDescription: (
            <>
                <p>
                    Um, <em>actually</em>, you prefer to be called an{" "}
                    {highlightBracketedTerms("[Intellectual]")}.
                </p>
                <p>
                    {highlightBracketedTerms(
                        "You are [Creative], perhaps a little bit of a [Snob]. You've read up on all the [Dungeon Lore].",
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
            cost: <Dycen />,
            target: "1 Entity",
            range: "Melee 2",
            content: (
                <>
                    <p>
                        Attack an entity in <strong>Melee 2</strong> range, dealing <Dycen /> damage.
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
                        The word costs 1 <Dycen /> for every 3 alphabetical, non-space characters,{" "}
                        <em>rounded up</em>. This means 1-3 characters cost 1 <Dycen />, 4-6 cost 2{" "}
                        <Dycen />, 7-9 cost 3 <Dycen />, and so on. The target, range, and effects
                        of the word will be up to the GM to judge, and will be proportional to the
                        length and creativity of the word. You may <strong> not</strong> use words that have already been used in the same combat node. The effect can do the following, but is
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
                    Target a tag known from Scanning on an enemy boss's attack. Remove that tag, changing the properties of the boss attack accordingly.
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
            description: "Sticks and stones may break my wings, but words will never hurt me.",
            tags: ["Defensive", "Clash", "Wordsmith", "Ink"],
            cost: "Variable Ink",
            content: (
                <>
                    <p>
                        When you would take damage from a boss mechanic, you may spend{" "}
                        <strong>Ink</strong> to <strong>Clash</strong> instead of <Dycen />.
                    </p>
                    <p>
                        Every 3 <strong>Ink</strong> contributes 1 <Dycen /> to the <strong>Clash</strong>.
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
                name: "Penspear Signature",
                tags: ["Melee", "Attack", "Ink", "Wordsmith", "Creative"],
                content: (
                    <>
                        <p>
                            Attack an entity in <strong>Melee 2</strong> range, dealing <Dycen />.
                        </p>
                        <p>
                            Recover <Dycen /> <strong>Ink</strong>.
                        </p>
                        <p>
                            <UpgradeHighlight>Spell a word that is, at max, 4 characters long, and trigger it's effect, similar to <strong>Heavy Art: Written Word</strong>. This does not cost Ink.</UpgradeHighlight>
                        </p>
                    </>
                ),
            },
        },
        {
            roll: 2,
            baseArtType: "Heavy Art",
            changes: {
                name: "Written Lexicon",
                content: (
                    <>
                        <p>
                            Spend <strong>Ink</strong> to spell out a word that has an effect in combat.
                        </p>
                        <p>
                            The word costs 1 <Dycen /> for every <UpgradeHighlight>4 alphabetical, numerical, or symbolic</UpgradeHighlight> characters,{" "}
                            <em>rounded up</em>. This means <UpgradeHighlight>1-4 characters cost 1 <Dycen /></UpgradeHighlight>, <UpgradeHighlight>5-8 cost 2 <Dycen /></UpgradeHighlight>, <UpgradeHighlight>9-12 cost 3 <Dycen /></UpgradeHighlight>, and so on. The target, range, and effects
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
        },
        {
            roll: 3,
            baseArtType: "Special Art",
            changes: {
                name: "Tag Appropriation",
                limit: undefined,
                content: (
                    <>
                        <p>
                            Target a tag known from Scanning on an enemy boss's attack. Remove that tag, changing the properties of the boss attack accordingly.
                        </p>
                        <p>
                            <UpgradeHighlight>The removed tag can then be used to gain a temporary advantage, such as enhancing your next action or mitigating an incoming attack, at the GM's discretion.</UpgradeHighlight>
                        </p>
                    </>
                    
                ),
            },
        },
        {
            roll: 4,
            baseArtType: "Technical Art",
            changes: {
                name: "Boundless Inkwell",
                content: (
                    <>
                        <p>
                            Passive: At the start of battle, regain <UpgradeHighlight>50</UpgradeHighlight> <strong>Ink</strong>.<UpgradeHighlight>Double all Ink gained and lost from other sources.</UpgradeHighlight>
                        </p>
                        <p>
                            Each unit of Ink represents an alphabetical character used in{" "}
                            <strong>Wordsmith</strong> actions.
                        </p>
                    </>
                ),
            },
        },
        {
            roll: 5,
            baseArtType: "Defensive Art",
            changes: {
                name: "Word Duel",
                tags: ["Defensive", "Clash", "Wordsmith", "Ink", "Creative"],
                content: (
                    <>
                        <p>
                            When you would take damage from a boss mechanic, you may spend{" "}
                            <strong>Ink</strong> to <strong>Clash</strong> instead of <Dycen />.
                        </p>
                        <p>
                            Every 3 <strong>Ink</strong> contributes 1 <Dycen /> to the <strong>Clash</strong>.
                        </p>
                        <p>
                            <UpgradeHighlight>You may form a word up to the length of the <strong>Ink</strong> you spend, and activate its effects accordingly.</UpgradeHighlight>
                        </p>
                    </>
                ),
            },
        },
        {
            roll: 6,
            art: {
                id: "rewrite",
                artType: "Class Upgrade Art",
                name: "Rewrite",
                description: "Sometimes one letter changes a lot about a word.",
                tags: ["Wordsmith", "Creative", "Ink"],
                cost: (
                    <>
                        <UpgradeHighlight><Dycen /> and 3 Ink</UpgradeHighlight>
                    </>
                ),
                target: <UpgradeHighlight>1 entity or object</UpgradeHighlight>,
                range: <UpgradeHighlight>Half Arena</UpgradeHighlight>,
                limit: <UpgradeHighlight>Once per round</UpgradeHighlight>,
                content: <p><UpgradeHighlight>You may change or add 1 letter to an object or entity within range, altering its properties or effects accordingly.</UpgradeHighlight></p>,
            },
        },
    ],
    nextLabel: "Warden: Wings to Shield the Flock",
    nextHref: "/rulebook/resources/job-classes/warden",
};
