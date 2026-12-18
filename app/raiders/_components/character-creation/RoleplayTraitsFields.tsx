import { useState } from "react";
import { FiShuffle } from "react-icons/fi";
import TextField from "./TextField";
import { roleplayTraitWordTables } from "./roleplayTraitWordTables";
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

const mainTraitFields = [
    "positiveAdjective", "negativeAdjective", "professionNoun", "talentVerb", "adverb",
] as const satisfies readonly (keyof RoleplayTraitValues)[];

const bonusTraitFields = [
    "roleplayerPositiveAdjective", "roleplayerPositiveNoun", "roleplayerActionVerb",
    "roleplayerPluralNoun", "roleplayerAdverb",
] as const satisfies readonly (keyof RoleplayTraitValues)[];

function TraitSuggestion({
    fields,
    bonus = false,
    onChange,
}: {
    fields: readonly (keyof RoleplayTraitValues)[];
    bonus?: boolean;
    onChange: RoleplayTraitsFieldsProps["onChange"];
}) {
    const [suggestion, setSuggestion] = useState<string[] | null>(null);
    const label = bonus ? "roleplayer bonus traits" : "roleplaying traits";

    function suggest() {
        setSuggestion(fields.map((field) => {
            const words = roleplayTraitWordTables[field];
            return words[Math.floor(Math.random() * words.length)];
        }));
    }

    return (
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
            <button
                type="button"
                onClick={suggest}
                aria-label={`Suggest random ${label}`}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-sky-dark/40 px-3 py-2 text-sm font-semibold text-sky-dark hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
            >
                <FiShuffle aria-hidden="true" />
                Random suggestion
            </button>
            <p role="status" aria-atomic="true" className="text-sm text-ink/80">
                {suggestion && (bonus
                    ? `Suggestion: A ${suggestion[0]} ${suggestion[1]} that can ${suggestion[2]} ${suggestion[3]} ${suggestion[4]}.`
                    : `Suggestion: A ${suggestion[0]}, ${suggestion[1]} ${suggestion[2]} that ${suggestion[3]} ${suggestion[4]}.`)}
            </p>
            {suggestion && (
                <button
                    type="button"
                    onClick={() => fields.forEach((field, index) => onChange(field, suggestion[index]))}
                    aria-label={`Apply suggested ${label}`}
                    className="text-sm font-semibold text-sky-dark underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                >
                    Apply suggestion
                </button>
            )}
        </div>
    );
}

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
            <TraitSuggestion fields={mainTraitFields} onChange={onChange} />
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <TextField
                    name="positiveAdjective"
                    label="Positive adjective"
                    placeholder="Carefree"
                    value={values.positiveAdjective}
                    onChange={(value) => onChange("positiveAdjective", value)}
                />
                <TextField
                    name="negativeAdjective"
                    label="Negative adjective"
                    placeholder="Lackadaisical"
                    value={values.negativeAdjective}
                    onChange={(value) => onChange("negativeAdjective", value)}
                />
                <TextField
                    name="professionNoun"
                    label="Profession noun"
                    placeholder="Wanderer"
                    value={values.professionNoun}
                    onChange={(value) => onChange("professionNoun", value)}
                />
                <TextField
                    name="talentVerb"
                    label="Talent verb"
                    placeholder="Sings"
                    value={values.talentVerb}
                    onChange={(value) => onChange("talentVerb", value)}
                />
                <TextField
                    name="adverb"
                    label="Adverb"
                    placeholder="Beautifully"
                    value={values.adverb}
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
                    <TraitSuggestion fields={bonusTraitFields} bonus onChange={onChange} />
                    <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <TextField
                            name="roleplayerPositiveAdjective"
                            label="Positive adjective"
                            placeholder="Reliable"
                            value={values.roleplayerPositiveAdjective}
                            onChange={(value) =>
                                onChange("roleplayerPositiveAdjective", value)
                            }
                        />
                        <TextField
                            name="roleplayerPositiveNoun"
                            label="Positive noun"
                            placeholder="Guardian"
                            value={values.roleplayerPositiveNoun}
                            onChange={(value) => onChange("roleplayerPositiveNoun", value)}
                        />
                        <TextField
                            name="roleplayerActionVerb"
                            label="Action verb"
                            placeholder="Inspire"
                            value={values.roleplayerActionVerb}
                            onChange={(value) => onChange("roleplayerActionVerb", value)}
                        />
                        <TextField
                            name="roleplayerPluralNoun"
                            label="Plural noun"
                            placeholder="Allies"
                            value={values.roleplayerPluralNoun}
                            onChange={(value) => onChange("roleplayerPluralNoun", value)}
                        />
                        <TextField
                            name="roleplayerAdverb"
                            label="Adverb"
                            placeholder="Fearlessly"
                            value={values.roleplayerAdverb}
                            onChange={(value) => onChange("roleplayerAdverb", value)}
                        />
                    </div>
                </div>
            )}
        </fieldset>
    );
}
