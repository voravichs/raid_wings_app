export const MAX_CHARACTER_NAME_LENGTH = 15;

export default function CharacterNameField() {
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
                    className="w-full rounded-lg border border-sky-dark/30 bg-paper px-3 py-3 text-lg text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-sky-dark focus:ring-2 focus:ring-sky/40"
                />
            </label>
            <p id="character-name-hint" className="mt-1 text-sm text-ink/70">
                Maximum {MAX_CHARACTER_NAME_LENGTH} characters.
            </p>
        </fieldset>
    );
}
