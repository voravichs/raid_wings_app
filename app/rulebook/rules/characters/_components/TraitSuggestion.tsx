"use client";

import { useState } from "react";
import { FiShuffle } from "react-icons/fi";
import { roleplayTraitWordTables } from "@/app/raiders/_components/character-creation/roleplayTraitWordTables";

const mainTraitFields = [
    "positiveAdjective",
    "negativeAdjective",
    "professionNoun",
    "talentVerb",
    "adverb",
] as const;

const bonusTraitFields = [
    "roleplayerPositiveAdjective",
    "roleplayerPositiveNoun",
    "roleplayerActionVerb",
    "roleplayerPluralNoun",
    "roleplayerAdverb",
] as const;

type Suggestion = {
    main: readonly string[];
    bonus: readonly string[];
};

function Trait({ children }: { children: string }) {
    return (
        <span className="inline-block rounded-md border border-sky-dark/30 bg-sky/20 px-1.5 py-0.5 font-sans not-italic text-sky-dark">
            {children}
        </span>
    );
}

function randomWord(field: keyof typeof roleplayTraitWordTables) {
    const words = roleplayTraitWordTables[field];
    return words[Math.floor(Math.random() * words.length)];
}

export default function TraitSuggestion() {
    const [suggestion, setSuggestion] = useState<Suggestion | null>(null);

    function suggest() {
        const main = mainTraitFields.map(randomWord);
        const bonus = bonusTraitFields.map(randomWord);
        setSuggestion({ main, bonus });
    }

    return (
        <aside
            aria-labelledby="trait-suggestion-title"
            className="my-6 rounded-xl border border-sky-dark/25 bg-sky-dark/5 p-5"
        >
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h4 id="trait-suggestion-title" className="font-serif text-xl font-bold text-ink">
                        Need a roleplay trait idea?
                    </h4>
                </div>
                <button
                    type="button"
                    onClick={suggest}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-sky-dark/40 px-3 py-2 text-sm font-semibold text-sky-dark hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                >
                    <FiShuffle aria-hidden="true" />
                    Random suggestion
                </button>
            </div>
            {suggestion && (
                <div role="status" aria-atomic="true" className="mt-4 space-y-3">
                    <p className="font-serif italic text-ink">
                        You are a <Trait>{suggestion.main[0]}</Trait>,{" "}
                        <Trait>{suggestion.main[1]}</Trait>{" "}
                        <Trait>{suggestion.main[2]}</Trait> that{" "}
                        <Trait>{suggestion.main[3]}</Trait>{" "}
                        <Trait>{suggestion.main[4]}</Trait>.
                    </p>
                    <p className="text-sm text-ink/75">
                        <strong>Roleplayer bonus idea:</strong> Your allies regard you as a{" "}
                        <Trait>{suggestion.bonus[0]}</Trait>{" "}
                        <Trait>{suggestion.bonus[1]}</Trait> that has the ability to{" "}
                        <Trait>{suggestion.bonus[2]}</Trait>{" "}
                        <Trait>{suggestion.bonus[3]}</Trait>{" "}
                        <Trait>{suggestion.bonus[4]}</Trait>.
                    </p>
                </div>
            )}
        </aside>
    );
}
