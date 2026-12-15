import TextField from "./TextField";
import type { Motivation } from "@/util/characters";

type RoleplayTraitsFieldsProps = {
    motivation: Motivation | "";
};

export default function RoleplayTraitsFields({ motivation }: RoleplayTraitsFieldsProps) {
    return (
        <fieldset>
            <legend className="font-serif text-2xl font-bold text-ink">3. Choose roleplaying traits</legend>
            <p className="mt-1 max-w-3xl text-ink/70">
                Fill in the words to describe your character. These traits can guide roleplay and skill checks.
            </p>
            <p className="mt-3 rounded-lg border-l-4 border-sky-dark/50 bg-sky-dark/5 p-4 font-serif italic text-ink">
                You are a [Positive Adjective], [Negative Adjective] [Profession Noun] that [Talent Verb] [Adverb].
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <TextField name="positiveAdjective" label="Positive adjective" placeholder="Carefree" />
                <TextField name="negativeAdjective" label="Negative adjective" placeholder="Lackadaisical" />
                <TextField name="professionNoun" label="Profession noun" placeholder="Wanderer" />
                <TextField name="talentVerb" label="Talent verb" placeholder="Sings" />
                <TextField name="adverb" label="Adverb" placeholder="Beautifully" />
            </div>

            {motivation === "Roleplayer" && (
                <div className="mt-6 rounded-xl border border-sky-dark/30 bg-sky-dark/5 p-5">
                    <h3 className="font-serif text-xl font-bold text-ink">Roleplayer bonus trait</h3>
                    <p className="mt-2 rounded-lg border-l-4 border-sky-dark/50 bg-paper p-4 font-serif italic text-ink">
                        Your allies regard you as a [Positive Adjective] [Positive Noun] that has the ability to [Action Verb] [Plural Noun] [Adverb].
                    </p>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <TextField name="roleplayerPositiveAdjective" label="Positive adjective" placeholder="Reliable" />
                        <TextField name="roleplayerPositiveNoun" label="Positive noun" placeholder="Guardian" />
                        <TextField name="roleplayerActionVerb" label="Action verb" placeholder="Inspire" />
                        <TextField name="roleplayerPluralNoun" label="Plural noun" placeholder="Allies" />
                        <TextField name="roleplayerAdverb" label="Adverb" placeholder="Fearlessly" />
                    </div>
                </div>
            )}
        </fieldset>
    );
}
