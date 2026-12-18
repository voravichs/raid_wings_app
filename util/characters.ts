import { createNormalD6, isDycenCollection, type Dycen } from "./dycen";

export const WINGKIN_OPTIONS = [
    {
        name: "Avia",
        description: "Avia are the most common type of Wingkin, but also the most diverse. Avia descended from all types of avian species, and retain the wide ranging difference in plumage and stature among those species. Despite those differences in lineage, most Avia Wingkin share the same capabilities for flight, eyesight, and speech.",
        image: "/sprites/avia/avia_01.png",
    },
    {
        name: "Draco",
        description: "Proud, haughty, hot-headed. The Draco are said to have been birthed from the idea of mythical dragons. By the grace of the Dream, even myths and stories are made real to the Alates. Draco are characterized by bright plumage on their crowns, tough scales, and a prehensile tail.",
        image: "/sprites/draco/draco_01.png",
    },
    {
        name: "Lepido",
        description: "In the old world below the clouds, there's said to have been a folk legend of a winged beast with glowing red eyes. The Dream, in its infinite wisdom, made them a reality, elevating moths and other insectoid creatures to great heights. They're not as scary their old world counterparts, and are by and large quite demure and craven.",
        image: "/sprites/lepido/lepido_01.png",
    },
    {
        name: "Chiro",
        description: "By the grace of the Dream, noctural bats were released from the night and given sight as the Chiro. Instinct sometimes wins however, and the Chiro have a tendency towards making behavioral tics like mouth clicking and vocal stims.",
        image: "/sprites/chiro/chiro_02.png",
    },
] as const;

export const MOTIVATION_OPTIONS = [
    {
        name: "Leader",
        flavorText: "You like to call the shots. You're the raid leader, or maybe the shot caller for your party. The sense of control you get when your minions- I mean, party members, obey is exhilarating.",
        effect: "+2 bonus to the Scan action.",
    },
    {
        name: "Battle-Hungry",
        flavorText: "You have an unended lust for battle. You're here to beat up big, grand bosses and nothing will stand in your way. Whose next?!",
        effect: "+2 bonus to Dycen when dealing damage.",
    },
    {
        name: "Looter",
        flavorText: "You're an absolute loot goblin. Everyone's here to maybe have fun, beat up some bosses, but you're here to revel in all the loot you'll find. Just don't fret when it all gets taken from you at the end of a dungeon run!",
        effect: "Roll three Dycen and earn 10 Crystals per point rolled after each combat node.",
    },
    {
        name: "Newbie",
        flavorText: "You don't know why you're here. Maybe someone dragged you into this profession, and now you're here for the long run. You're probably out of your depth, but at least you're having fun, right? If anything, you're good at running away from danger!",
        effect: "+1 Movement Value and +1 bonus to the Dodge Roll action.",
    },
    {
        name: "Veteran",
        flavorText: "This isn't your first raid. You've seen it all, unruly party members, raid team drama, and the struggle to survive. You've got a few tricks up your sleeve to keep yourself alive.",
        effect: "Gain a free class upgrade at the start of a session.",
    },
    {
        name: "Roleplayer",
        flavorText: "It's not about the fighting, it's what the fighting means to you. Everyone else may have selfish goals when they raid, but you are here to serve the will of the Dream to its fullest. You are resourceful, for you know how best to stick to your own morals and creed.",
        effect: "Gain an additional roleplay trait phrase.",
    },
] as const;

export const JOB_CLASS_OPTIONS = [
    {
        name: "Astra",
        href: "/rulebook/resources/job-classes/astra",
        subtitle: "The Shooting Star",
        description: "High-flying martial strikes and mobility.",
    },
    {
        name: "Gambit",
        href: "/rulebook/resources/job-classes/gambit",
        subtitle: "The Dycen is Cast",
        description: "Manipulates Dycen and embraces chance.",
    },
    {
        name: "Phoenix",
        href: "/rulebook/resources/job-classes/phoenix",
        subtitle: "Mythical Vitality",
        description: "Survives, heals, and rises again.",
    },
    {
        name: "Quill",
        href: "/rulebook/resources/job-classes/quill",
        subtitle: "Mighter than the Sword",
        description: "Wields a Penspear to make words real.",
    },
    {
        name: "Warden",
        href: "/rulebook/resources/job-classes/warden",
        subtitle: "Wings to Shield the Flock",
        description: "Protects allies and excels in duels.",
    },
    {
        name: "Zephyr",
        href: "/rulebook/resources/job-classes/zephyr",
        subtitle: "Eye of the Storm",
        description: "Dominates the battlefield from within their storm.",
    },
] as const;

export type Wingkin = (typeof WINGKIN_OPTIONS)[number]["name"];
export type Motivation = (typeof MOTIVATION_OPTIONS)[number]["name"];
export type JobClass = (typeof JOB_CLASS_OPTIONS)[number]["name"];

export const WINGKIN_VARIATIONS = {
    Avia: [
        { id: "avia" },
        { id: "aviaowl" },
        { id: "aviaeagle" },
    ],
    Draco: [{ id: "draco" }],
    Lepido: [{ id: "lepido" }],
    Chiro: [{ id: "chiro" }],
} as const satisfies Record<Wingkin, readonly { id: string }[]>;

export type WingkinVariation = (typeof WINGKIN_VARIATIONS)[Wingkin][number]["id"];

export type RoleplayTraits = {
    positiveAdjective: string;
    negativeAdjective: string;
    professionNoun: string;
    talentPhrase: string;
    roleplayerTrait?: {
        positiveAdjective: string;
        positiveNoun: string;
        actionPhrase: string;
    };
};

type LegacyRoleplayTraits = {
    positiveAdjective: string;
    negativeAdjective: string;
    professionNoun: string;
    talentVerb: string;
    adverb: string;
    roleplayerTrait?: {
        positiveAdjective: string;
        positiveNoun: string;
        actionVerb: string;
        pluralNoun: string;
        adverb: string;
    };
};

export function getRoleplayTraitTerms(traits: RoleplayTraits) {
    const terms = [
        traits.positiveAdjective,
        traits.negativeAdjective,
        traits.professionNoun,
        traits.talentPhrase,
    ];

    if (traits.roleplayerTrait) {
        terms.push(
            traits.roleplayerTrait.positiveAdjective,
            traits.roleplayerTrait.positiveNoun,
            traits.roleplayerTrait.actionPhrase,
        );
    }

    return terms;
}

export type SavedCharacter = {
    id: string;
    createdAt: string;
    name: string;
    wingkin: Wingkin;
    portraitVariation: WingkinVariation;
    portraitColor: number;
    motivation: Motivation;
    jobClass: JobClass;
    roleplayTraits: RoleplayTraits;
    dycen: Dycen[];
    currentHp?: number;
    currentMv?: number;
    upgrades: number[];
    items: CharacterSheetEntry[];
    passives: CharacterSheetEntry[];
    crystals: number;
};

export type CharacterSheetEntry = {
    id: string;
    name: string;
    description: string;
    cost?: string;
    uses?: string;
    enhanced?: boolean;
};

const STORAGE_KEY = "raid-wings-characters";
const PORTRAIT_COLOR_COUNT = 20;

export function getWingkinVariations(wingkin: Wingkin) {
    return WINGKIN_VARIATIONS[wingkin];
}

export function hasWideWingkinPortrait(wingkin: Wingkin) {
    return wingkin === "Draco" || wingkin === "Chiro";
}

export function getWingkinPortraitPath(
    wingkin: Wingkin,
    variation: WingkinVariation,
    color: number,
) {
    const selectedVariation = getWingkinVariations(wingkin).find(
        (option) => option.id === variation,
    );
    if (!selectedVariation) {
        throw new Error(`The ${variation} portrait is not available for ${wingkin}.`);
    }
    if (!Number.isInteger(color) || color < 1 || color > PORTRAIT_COLOR_COUNT) {
        throw new Error(`Portrait color must be a number from 1 to ${PORTRAIT_COLOR_COUNT}.`);
    }

    return `/sprites/${selectedVariation.id}/${selectedVariation.id}_${String(color).padStart(2, "0")}.png`;
}

export function getWingkinTokenPath(
    wingkin: Wingkin,
    variation: WingkinVariation,
    color: number,
) {
    const selectedVariation = getWingkinVariations(wingkin).find(
        (option) => option.id === variation,
    );
    if (!selectedVariation) {
        throw new Error(`The ${variation} token is not available for ${wingkin}.`);
    }
    if (!Number.isInteger(color) || color < 1 || color > PORTRAIT_COLOR_COUNT) {
        throw new Error(`Token color must be a number from 1 to ${PORTRAIT_COLOR_COUNT}.`);
    }

    return `/sprites/${selectedVariation.id}/${selectedVariation.id}_token_${String(color).padStart(2, "0")}.png`;
}

function isWingkinVariation(wingkin: Wingkin, value: unknown): value is WingkinVariation {
    return getWingkinVariations(wingkin).some((option) => option.id === value);
}

function isOneOf<T extends string>(
    value: unknown,
    options: readonly { name: T }[],
): value is T {
    return typeof value === "string" && options.some((option) => option.name === value);
}

function hasStringFields(
    value: unknown,
    fields: readonly string[],
): value is Record<string, unknown> {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    const record = value as Record<string, unknown>;
    return fields.every((field) => typeof record[field] === "string");
}

function isRoleplayTraits(value: unknown): value is RoleplayTraits | LegacyRoleplayTraits {
    if (
        !hasStringFields(value, [
            "positiveAdjective",
            "negativeAdjective",
            "professionNoun",
        ])
    ) {
        return false;
    }

    const hasTalentPhrase = hasStringFields(value, ["talentPhrase"]);
    const hasLegacyTalentFields = hasStringFields(value, ["talentVerb", "adverb"]);
    if (!hasTalentPhrase && !hasLegacyTalentFields) {
        return false;
    }

    const roleplayerTrait = value.roleplayerTrait;
    return (
        roleplayerTrait === undefined ||
        (hasStringFields(roleplayerTrait, ["positiveAdjective", "positiveNoun"]) &&
            (hasStringFields(roleplayerTrait, ["actionPhrase"]) ||
                hasStringFields(roleplayerTrait, ["actionVerb", "pluralNoun", "adverb"])))
    );
}

type LegacySavedCharacter = Omit<
    SavedCharacter,
    "dycen" | "roleplayTraits" | "upgrades" | "items" | "passives" | "crystals"
> & {
    dycen?: Dycen[];
    roleplayTraits: RoleplayTraits | LegacyRoleplayTraits;
    upgrades?: number[] | CharacterSheetEntry[];
    items?: CharacterSheetEntry[];
    passives?: CharacterSheetEntry[];
    crystals?: number;
};

function isCharacterSheetEntryCollection(value: unknown): value is CharacterSheetEntry[] {
    return (
        Array.isArray(value) &&
        value.every(
            (entry) =>
                typeof entry === "object" &&
                entry !== null &&
                hasStringFields(entry, ["id", "name", "description"]) &&
                (entry.cost === undefined || typeof entry.cost === "string") &&
                (entry.uses === undefined || typeof entry.uses === "string") &&
                (entry.enhanced === undefined || typeof entry.enhanced === "boolean"),
        )
    );
}

function isUpgradeRollCollection(value: unknown): value is number[] {
    return (
        Array.isArray(value) &&
        new Set(value).size === value.length &&
        value.every((roll) => Number.isInteger(roll) && roll >= 1 && roll <= 6)
    );
}

function isSavedCharacter(value: unknown): value is SavedCharacter | LegacySavedCharacter {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    const character = value as Record<string, unknown>;
    if (
        typeof character.id === "string" &&
        typeof character.createdAt === "string" &&
        typeof character.name === "string" &&
        (character.currentHp === undefined ||
            (typeof character.currentHp === "number" &&
                Number.isFinite(character.currentHp))) &&
        (character.currentMv === undefined ||
            (typeof character.currentMv === "number" &&
                Number.isFinite(character.currentMv))) &&
        (character.crystals === undefined ||
            (typeof character.crystals === "number" &&
                Number.isSafeInteger(character.crystals) &&
                character.crystals >= 0)) &&
        (character.upgrades === undefined ||
            isUpgradeRollCollection(character.upgrades) ||
            isCharacterSheetEntryCollection(character.upgrades)) &&
        (character.items === undefined || isCharacterSheetEntryCollection(character.items)) &&
        (character.passives === undefined ||
            isCharacterSheetEntryCollection(character.passives)) &&
        (character.dycen === undefined || isDycenCollection(character.dycen)) &&
        isOneOf(character.wingkin, WINGKIN_OPTIONS) &&
        isOneOf(character.motivation, MOTIVATION_OPTIONS) &&
        isOneOf(character.jobClass, JOB_CLASS_OPTIONS) &&
        isRoleplayTraits(character.roleplayTraits)
    ) {
        return (
            (character.motivation !== "Roleplayer" ||
                character.roleplayTraits.roleplayerTrait !== undefined) &&
            (character.portraitVariation === undefined ||
                isWingkinVariation(character.wingkin, character.portraitVariation)) &&
            (character.portraitColor === undefined ||
                (Number.isInteger(character.portraitColor) &&
                    Number(character.portraitColor) >= 1 &&
                    Number(character.portraitColor) <= PORTRAIT_COLOR_COUNT))
        );
    }

    return false;
}

function normalizeRoleplayTraits(
    traits: RoleplayTraits | LegacyRoleplayTraits,
): RoleplayTraits {
    if ("talentPhrase" in traits) {
        return traits;
    }

    return {
        positiveAdjective: traits.positiveAdjective,
        negativeAdjective: traits.negativeAdjective,
        professionNoun: traits.professionNoun,
        talentPhrase: `${traits.talentVerb} ${traits.adverb}`,
        ...(traits.roleplayerTrait
            ? {
                  roleplayerTrait: {
                      positiveAdjective: traits.roleplayerTrait.positiveAdjective,
                      positiveNoun: traits.roleplayerTrait.positiveNoun,
                      actionPhrase: [
                          traits.roleplayerTrait.actionVerb,
                          traits.roleplayerTrait.pluralNoun,
                          traits.roleplayerTrait.adverb,
                      ].join(" "),
                  },
              }
            : {}),
    };
}

export function loadCharacters(): SavedCharacter[] {
    const storedCharacters = window.localStorage.getItem(STORAGE_KEY);
    if (!storedCharacters) {
        return [];
    }

    const parsed: unknown = JSON.parse(storedCharacters);
    if (!Array.isArray(parsed) || !parsed.every(isSavedCharacter)) {
        throw new Error("Saved character data is invalid. Clear it from browser storage and try again.");
    }

    return parsed.map((character) => ({
        ...character,
        roleplayTraits: normalizeRoleplayTraits(character.roleplayTraits),
        dycen: character.dycen ?? [createNormalD6()],
        upgrades: isUpgradeRollCollection(character.upgrades) ? character.upgrades : [],
        items: character.items ?? [],
        passives: character.passives ?? [],
        crystals: character.crystals ?? 0,
        portraitVariation:
            character.portraitVariation ?? getWingkinVariations(character.wingkin)[0].id,
        portraitColor: character.portraitColor ?? 1,
    }));
}

export function saveCharacter(character: SavedCharacter): SavedCharacter[] {
    const characters = [character, ...loadCharacters()];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(characters));
    return characters;
}

export function updateCharacter(updatedCharacter: SavedCharacter): SavedCharacter[] {
    const characters = loadCharacters();
    const characterIndex = characters.findIndex(
        (character) => character.id === updatedCharacter.id,
    );
    if (characterIndex === -1) {
        throw new Error("The character to update is not saved in this browser.");
    }

    const updatedCharacters = [...characters];
    updatedCharacters[characterIndex] = updatedCharacter;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedCharacters));
    return updatedCharacters;
}

export function deleteCharacter(id: string): SavedCharacter[] {
    const characters = loadCharacters().filter((character) => character.id !== id);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(characters));
    return characters;
}
