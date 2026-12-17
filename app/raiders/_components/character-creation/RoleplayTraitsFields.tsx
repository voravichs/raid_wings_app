import TextField from "./TextField";
import type { Motivation } from "@/util/characters";

export type RoleplayTraitValues = {
    positiveAdjective: string;
    negativeAdjective: string;
    professionNoun: string;
    talentVerb: string;
    adverb: string;
    roleplayerPositiveAdjective: string;
    roleplayerPositiveNoun: string;
    roleplayerActionVerb: string;
    roleplayerPluralNoun: string;
    roleplayerAdverb: string;
};

type RoleplayTraitsFieldsProps = {
    motivation: Motivation | "";
    values: RoleplayTraitValues;
    onChange: (name: keyof RoleplayTraitValues, value: string) => void;
};

function phraseTerm(value: string, label: string) {
    return value ? (
        <span className="inline-block rounded-md border border-sky-dark/30 bg-sky/20 px-1.5 py-0.5 text-sky-dark">
            {value}
        </span>
    ) : (
        `[${label}]`
    );
}

export default function RoleplayTraitsFields({
    motivation,
    values,
    onChange,
}: RoleplayTraitsFieldsProps) {
    return (
        <fieldset>
            <legend className="font-serif text-2xl font-bold text-ink">3. Choose roleplaying traits</legend>
            <p className="mt-1 max-w-3xl text-ink/70">
                Fill in the words to describe your character. These traits can guide roleplay and skill checks.
            </p>
            <p className="mt-3 rounded-lg border-l-4 border-sky-dark/50 bg-sky-dark/5 p-4 font-serif italic text-ink">
                You are a {phraseTerm(values.positiveAdjective, "Positive Adjective")},{" "}
                {phraseTerm(values.negativeAdjective, "Negative Adjective")}{" "}
                {phraseTerm(values.professionNoun, "Profession Noun")} that{" "}
                {phraseTerm(values.talentVerb, "Talent Verb")}{" "}
                {phraseTerm(values.adverb, "Adverb")}.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <TextField
                    name="positiveAdjective"
                    label="Positive adjective"
                    placeholder="Carefree"
                    onChange={(value) => onChange("positiveAdjective", value)}
                />
                <TextField
                    name="negativeAdjective"
                    label="Negative adjective"
                    placeholder="Lackadaisical"
                    onChange={(value) => onChange("negativeAdjective", value)}
                />
                <TextField
                    name="professionNoun"
                    label="Profession noun"
                    placeholder="Wanderer"
                    onChange={(value) => onChange("professionNoun", value)}
                />
                <TextField
                    name="talentVerb"
                    label="Talent verb"
                    placeholder="Sings"
                    onChange={(value) => onChange("talentVerb", value)}
                />
                <TextField
                    name="adverb"
                    label="Adverb"
                    placeholder="Beautifully"
                    onChange={(value) => onChange("adverb", value)}
                />
            </div>

            {motivation === "Roleplayer" && (
                <div className="mt-6 rounded-xl border border-sky-dark/30 bg-sky-dark/5 p-5">
                    <h3 className="font-serif text-xl font-bold text-ink">Roleplayer bonus trait</h3>
                    <p className="mt-2 rounded-lg border-l-4 border-sky-dark/50 bg-paper p-4 font-serif italic text-ink">
                        Your allies regard you as a{" "}
                        {phraseTerm(values.roleplayerPositiveAdjective, "Positive Adjective")}{" "}
                        {phraseTerm(values.roleplayerPositiveNoun, "Positive Noun")} that has the
                        ability to {phraseTerm(values.roleplayerActionVerb, "Action Verb")}{" "}
                        {phraseTerm(values.roleplayerPluralNoun, "Plural Noun")}{" "}
                        {phraseTerm(values.roleplayerAdverb, "Adverb")}.
                    </p>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <TextField
                            name="roleplayerPositiveAdjective"
                            label="Positive adjective"
                            placeholder="Reliable"
                            onChange={(value) =>
                                onChange("roleplayerPositiveAdjective", value)
                            }
                        />
                        <TextField
                            name="roleplayerPositiveNoun"
                            label="Positive noun"
                            placeholder="Guardian"
                            onChange={(value) => onChange("roleplayerPositiveNoun", value)}
                        />
                        <TextField
                            name="roleplayerActionVerb"
                            label="Action verb"
                            placeholder="Inspire"
                            onChange={(value) => onChange("roleplayerActionVerb", value)}
                        />
                        <TextField
                            name="roleplayerPluralNoun"
                            label="Plural noun"
                            placeholder="Allies"
                            onChange={(value) => onChange("roleplayerPluralNoun", value)}
                        />
                        <TextField
                            name="roleplayerAdverb"
                            label="Adverb"
                            placeholder="Fearlessly"
                            onChange={(value) => onChange("roleplayerAdverb", value)}
                        />
                    </div>
                </div>
            )}
        </fieldset>
    );
}
