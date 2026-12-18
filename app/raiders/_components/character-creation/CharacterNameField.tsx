import { useState } from "react";
import { FiShuffle } from "react-icons/fi";

export const MAX_CHARACTER_NAME_LENGTH = 15;

const FIRST_NAMES = [
    "Jem", "Geo", "Ash", "Fae", "Kai", "Wren", "Sol", "Nyx", "Ren", "Ivy",
    "Ari", "Zev", "Lux", "Finn", "Rue", "Jax", "Eve", "Neo", "Pip", "Ray",
    "Koa", "Lyn", "Noa", "Mae", "Rin", "Leo", "Kit", "Fey", "Ace", "Ori",
    "Sia", "Tao", "Jin", "Mia", "Roe", "Zia", "Van", "Luz", "Bryn", "Ava",
    "Eli", "Nox", "Kip", "Uma", "Rio", "Bea", "Rey", "Cas", "Nia", "Fox",
    "Len", "Joy", "Eon", "Moe", "Ira", "Dex", "Lia", "Tor", "Mika", "Zoe",
    "Rae", "Sam", "Grul", "Aya", "Max", "Fia", "Pax", "Liv", "Roy", "Elle",
    "Juno", "Cal", "Vee", "Sky", "Zed", "Una", "Teo", "May", "Ron", "Lio",
    "Poe", "Emi", "Gus", "Iris", "Fen", "Lune", "Mel", "Vin", "Kira", "Dan",
    "Eri", "Rex", "Tia", "Syl", "Zen",
] as const;

const LAST_NAMES = [
    "Thorne", "Stellar", "Vale", "Moon", "Nimbus", "Gale", "Ember", "Bloom",
    "Cloud", "Dusk", "Dawn", "Storm", "Dream", "Frost", "Feather", "Flint",
    "Mist", "Sky", "Clover", "Hollow", "Blaze", "Star", "Drift", "Whisper",
    "Night", "Comet", "Willow", "Glimmer", "Talon", "Haze", "Rain", "Cinder",
    "Azure", "Fern", "Shadow", "Velvet", "Halo", "Moss", "Breeze", "Spark",
    "Silver", "Dew", "Eclipse", "Flame", "Honey", "Aurora", "Silk", "Twilight",
    "Lunar", "Meadow", "Dust", "Echo", "Vesper", "Scale", "Petal", "Tempest",
    "Wisp", "Amethyst", "Finch", "Flare", "Mirage", "Solstice", "Raven",
    "Shimmer", "Slumber", "Orchid", "Fang", "Crystal", "Shade", "Horizon",
    "Pollen", "Reverie", "Ash", "Snow", "Flight", "Lilac", "Aether", "Sun",
    "Midnight", "Wish", "Stone", "Veil", "Wilde", "Nova", "Nectar", "Obsidian",
    "Starfall", "Thunder", "Lotus", "Wyvern", "Sable", "Daydream", "Wing",
    "Stardust", "Moonlight",
] as const;

export default function CharacterNameField() {
    const [name, setName] = useState("");
    const [suggestion, setSuggestion] = useState<string | null>(null);

    function suggestName() {
        const validNames: string[] = [];
        for (const firstName of FIRST_NAMES) {
            for (const lastName of LAST_NAMES) {
                const fullName = `${firstName} ${lastName}`;
                if (fullName.length <= MAX_CHARACTER_NAME_LENGTH) validNames.push(fullName);
            }
        }
        setSuggestion(validNames[Math.floor(Math.random() * validNames.length)]);
    }

    return (
        <fieldset>
            <legend className="font-serif text-2xl font-bold text-ink">5. Name your character</legend>
            <label className="mt-4 block max-w-xl">
                <span className="mb-1 block text-sm font-semibold text-ink">Character name</span>
                <input
                    name="characterName"
                    required
                    maxLength={MAX_CHARACTER_NAME_LENGTH}
                    aria-describedby="character-name-hint"
                    autoComplete="nickname"
                    placeholder="Jem Hawthorne"
                    value={name}
                    onChange={(event) => setName(event.currentTarget.value)}
                    className="w-full rounded-lg border border-sky-dark/30 bg-paper px-3 py-3 text-lg text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-sky-dark focus:ring-2 focus:ring-sky/40"
                />
            </label>
            <p id="character-name-hint" className="mt-1 text-sm text-ink/70">
                Maximum {MAX_CHARACTER_NAME_LENGTH} characters.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                <button
                    type="button"
                    onClick={suggestName}
                    aria-label="Suggest a random character name"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-sky-dark/40 px-3 py-2 text-sm font-semibold text-sky-dark hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                >
                    <FiShuffle aria-hidden="true" />
                    Random suggestion
                </button>
                <p role="status" aria-atomic="true" className="text-sm text-ink/80">
                    {suggestion && `Suggestion: ${suggestion}`}
                </p>
                {suggestion && (
                    <button
                        type="button"
                        onClick={() => setName(suggestion)}
                        aria-label={`Use suggested name ${suggestion}`}
                        className="cursor-pointer text-sm font-semibold text-sky-dark underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                    >
                        Apply suggestion
                    </button>
                )}
            </div>
        </fieldset>
    );
}
