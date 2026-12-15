"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type SubmitEvent } from "react";
import { FiArrowLeft, FiRotateCcw } from "react-icons/fi";
import {
    saveCharacter,
    type JobClass,
    type Motivation,
    type RoleplayTraits,
    type Wingkin,
    type WingkinVariation,
    getWingkinVariations,
} from "@/util/characters";
import CharacterNameField from "./character-creation/CharacterNameField";
import JobClassSelection from "./character-creation/JobClassSelection";
import MotivationSelection from "./character-creation/MotivationSelection";
import RoleplayTraitsFields from "./character-creation/RoleplayTraitsFields";
import WingkinSelection from "./character-creation/WingkinSelection";

function readField(formData: FormData, name: string) {
    return String(formData.get(name) ?? "").trim();
}

export default function CharacterCreator() {
    const router = useRouter();
    const formRef = useRef<HTMLFormElement>(null);
    const [wingkin, setWingkin] = useState<Wingkin | "">("");
    const [portraitVariation, setPortraitVariation] = useState<WingkinVariation | "">("");
    const [portraitColor, setPortraitColor] = useState<number | null>(null);
    const [motivation, setMotivation] = useState<Motivation | "">("");
    const [jobClass, setJobClass] = useState<JobClass | "">("");
    const [saveError, setSaveError] = useState<string | null>(null);
    const [wingkinSelectionKey, setWingkinSelectionKey] = useState(0);

    function handleReset() {
        formRef.current?.reset();
        setWingkin("");
        setPortraitVariation("");
        setPortraitColor(null);
        setMotivation("");
        setJobClass("");
        setSaveError(null);
        setWingkinSelectionKey((key) => key + 1);
    }

    function handleWingkinChange(value: Wingkin | "") {
        if (value && value !== wingkin) {
            setPortraitVariation(getWingkinVariations(value)[0].id);
            setPortraitColor(null);
        }
        setWingkin(value);
    }

    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setSaveError(null);

        if (!wingkin || !portraitVariation || !portraitColor || !motivation || !jobClass) {
            setSaveError(
                "Choose a Wingkin portrait and color, Motivation, and Job Class before saving.",
            );
            return;
        }

        const formData = new FormData(event.currentTarget);
        const name = readField(formData, "characterName");
        const roleplayTraits: RoleplayTraits = {
            positiveAdjective: readField(formData, "positiveAdjective"),
            negativeAdjective: readField(formData, "negativeAdjective"),
            professionNoun: readField(formData, "professionNoun"),
            talentVerb: readField(formData, "talentVerb"),
            adverb: readField(formData, "adverb"),
        };

        if (motivation === "Roleplayer") {
            roleplayTraits.roleplayerTrait = {
                positiveAdjective: readField(formData, "roleplayerPositiveAdjective"),
                positiveNoun: readField(formData, "roleplayerPositiveNoun"),
                actionVerb: readField(formData, "roleplayerActionVerb"),
                pluralNoun: readField(formData, "roleplayerPluralNoun"),
                adverb: readField(formData, "roleplayerAdverb"),
            };
        }

        const traitWords = [
            roleplayTraits.positiveAdjective,
            roleplayTraits.negativeAdjective,
            roleplayTraits.professionNoun,
            roleplayTraits.talentVerb,
            roleplayTraits.adverb,
            ...(roleplayTraits.roleplayerTrait
                ? Object.values(roleplayTraits.roleplayerTrait)
                : []),
        ];
        if (!name || traitWords.some((word) => !word)) {
            setSaveError("Enter a character name and complete each roleplaying-trait word.");
            return;
        }

        try {
            saveCharacter({
                id: crypto.randomUUID(),
                createdAt: new Date().toISOString(),
                name,
                wingkin,
                portraitVariation,
                portraitColor,
                motivation,
                jobClass,
                roleplayTraits,
            });
            router.push("/raiders");
        } catch (error) {
            setSaveError(
                error instanceof Error
                    ? `Could not save your character: ${error.message}`
                    : "Could not save your character to local storage.",
            );
        }
    }

    return (
        <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8">
            <Link
                href="/raiders"
                className="mb-6 inline-flex items-center gap-2 rounded-md text-sm font-semibold text-sky-dark underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-dark"
            >
                <FiArrowLeft aria-hidden="true" />
                Back to roster
            </Link>

            <div className="mb-8">
                <p className="mb-1 text-sm font-bold uppercase tracking-widest text-sky-dark">
                    Take flight, raider
                </p>
                <h1 className="font-serif text-4xl font-bold text-ink sm:text-5xl">
                    Create a character
                </h1>
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-10">
                <WingkinSelection
                    key={wingkinSelectionKey}
                    value={wingkin}
                    onChange={handleWingkinChange}
                    portraitVariation={portraitVariation}
                    onPortraitVariationChange={setPortraitVariation}
                    portraitColor={portraitColor}
                    onPortraitColorChange={setPortraitColor}
                />
                <MotivationSelection value={motivation} onChange={setMotivation} />
                <RoleplayTraitsFields motivation={motivation} />
                <JobClassSelection value={jobClass} onChange={setJobClass} />
                <CharacterNameField />

                {saveError && (
                    <p role="alert" className="rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-ink">
                        {saveError}
                    </p>
                )}

                <div className="flex flex-wrap gap-3">
                    <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-lg bg-sky-dark px-6 py-3 font-bold text-white shadow-sm transition-colors hover:bg-sky focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-dark"
                    >
                        Save character
                    </button>
                    <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-2 rounded-lg border border-sky-dark/40 px-6 py-3 font-bold text-sky-dark transition-colors hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-dark"
                    >
                        <FiRotateCcw aria-hidden="true" />
                        Reset
                    </button>
                </div>
            </form>
        </div>
    );
}
