"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type SubmitEvent } from "react";
import { FiArrowLeft, FiRotateCcw } from "react-icons/fi";
import {
    saveCharacter,
    getRoleplayTraitTerms,
    getWingkinPortraitPath,
    type JobClass,
    type Motivation,
    type RoleplayTraits,
    type SavedCharacter,
    type Wingkin,
    type WingkinVariation,
    getWingkinVariations,
} from "@/util/characters";
import { createNormalD6 } from "@/util/dycen";
import { JOB_CLASS_DATA } from "@/util/job-classes/registry";
import CharacterNameField, {
    MAX_CHARACTER_NAME_LENGTH,
} from "./character-creation/CharacterNameField";
import JobClassSelection from "./character-creation/JobClassSelection";
import MotivationSelection from "./character-creation/MotivationSelection";
import RoleplayTraitsFields, {
    type RoleplayTraitValues,
} from "./character-creation/RoleplayTraitsFields";
import WingkinSelection from "./character-creation/WingkinSelection";

function readField(formData: FormData, name: string) {
    return String(formData.get(name) ?? "").trim();
}

const EMPTY_ROLEPLAY_TRAIT_VALUES: RoleplayTraitValues = {
    positiveAdjective: "",
    negativeAdjective: "",
    professionNoun: "",
    talentVerb: "",
    adverb: "",
    roleplayerPositiveAdjective: "",
    roleplayerPositiveNoun: "",
    roleplayerActionVerb: "",
    roleplayerPluralNoun: "",
    roleplayerAdverb: "",
};

export default function CharacterCreator() {
    const router = useRouter();
    const formRef = useRef<HTMLFormElement>(null);
    const confirmationDialogRef = useRef<HTMLDialogElement>(null);
    const [wingkin, setWingkin] = useState<Wingkin | "">("");
    const [portraitVariation, setPortraitVariation] = useState<WingkinVariation | "">("");
    const [portraitColor, setPortraitColor] = useState<number | null>(null);
    const [motivation, setMotivation] = useState<Motivation | "">("");
    const [jobClass, setJobClass] = useState<JobClass | "">("");
    const [roleplayTraitValues, setRoleplayTraitValues] =
        useState<RoleplayTraitValues>(EMPTY_ROLEPLAY_TRAIT_VALUES);
    const [saveError, setSaveError] = useState<string | null>(null);
    const [selectionKey, setSelectionKey] = useState(0);
    const [characterToConfirm, setCharacterToConfirm] = useState<SavedCharacter | null>(null);

    const handleReset = useCallback(() => {
        formRef.current?.reset();
        setWingkin("");
        setPortraitVariation("");
        setPortraitColor(null);
        setMotivation("");
        setJobClass("");
        setRoleplayTraitValues(EMPTY_ROLEPLAY_TRAIT_VALUES);
        setSaveError(null);
        setCharacterToConfirm(null);
        setSelectionKey((key) => key + 1);
    }, []);

    useEffect(() => {
        handleReset();
    }, [handleReset]);

    useEffect(() => {
        const dialog = confirmationDialogRef.current;
        if (characterToConfirm && dialog && !dialog.open) {
            dialog.showModal();
        }
    }, [characterToConfirm]);

    function handleWingkinChange(value: Wingkin | "") {
        if (value && value !== wingkin) {
            setPortraitVariation(getWingkinVariations(value)[0].id);
            setPortraitColor(null);
        }
        setWingkin(value);
    }

    function handleRoleplayTraitChange(name: keyof RoleplayTraitValues, value: string) {
        setRoleplayTraitValues((current) => ({ ...current, [name]: value }));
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
            talentPhrase: [
                readField(formData, "talentVerb"),
                readField(formData, "adverb"),
            ].join(" "),
        };

        const roleplayTraitWords = [
            roleplayTraits.positiveAdjective,
            roleplayTraits.negativeAdjective,
            roleplayTraits.professionNoun,
            readField(formData, "talentVerb"),
            readField(formData, "adverb"),
        ];
        if (motivation === "Roleplayer") {
            roleplayTraits.roleplayerTrait = {
                positiveAdjective: readField(formData, "roleplayerPositiveAdjective"),
                positiveNoun: readField(formData, "roleplayerPositiveNoun"),
                actionPhrase: [
                    readField(formData, "roleplayerActionVerb"),
                    readField(formData, "roleplayerPluralNoun"),
                    readField(formData, "roleplayerAdverb"),
                ].join(" "),
            };
            roleplayTraitWords.push(
                roleplayTraits.roleplayerTrait.positiveAdjective,
                roleplayTraits.roleplayerTrait.positiveNoun,
                readField(formData, "roleplayerActionVerb"),
                readField(formData, "roleplayerPluralNoun"),
                readField(formData, "roleplayerAdverb"),
            );
        }

        if (!name || roleplayTraitWords.some((word) => !word)) {
            setSaveError("Enter a character name and complete each roleplaying-trait word.");
            return;
        }

        if (name.length > MAX_CHARACTER_NAME_LENGTH) {
            setSaveError(`Character names must be ${MAX_CHARACTER_NAME_LENGTH} characters or fewer.`);
            return;
        }

        const classStats = JOB_CLASS_DATA[jobClass].stats;
        setCharacterToConfirm({
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
            name,
            wingkin,
            portraitVariation,
            portraitColor,
            motivation,
            jobClass,
            roleplayTraits,
            dycen: [createNormalD6()],
            currentHp: classStats.hp,
            currentMv: classStats.mv,
            upgrades: [],
            items: [],
            passives: [],
            crystals: 0,
        });
    }

    function handleBackToEditing() {
        confirmationDialogRef.current?.close();
        setCharacterToConfirm(null);
        setSaveError(null);
    }

    function handleConfirmSave() {
        if (!characterToConfirm) {
            return;
        }

        setSaveError(null);
        try {
            saveCharacter(characterToConfirm);
            router.push("/raiders");
        } catch (error) {
            setSaveError(
                error instanceof Error
                    ? `Could not save your character: ${error.message}`
                    : "Could not save your character to local storage.",
            );
        }
    }

    const confirmationRoleplayTerms = characterToConfirm
        ? [
              ...JOB_CLASS_DATA[characterToConfirm.jobClass].stats.roleplayTraitTerms,
              ...getRoleplayTraitTerms(characterToConfirm.roleplayTraits),
          ]
        : [];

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

            {characterToConfirm && (
                <dialog
                    ref={confirmationDialogRef}
                    onClick={(event) => {
                        if (event.target === event.currentTarget) {
                            handleBackToEditing();
                        }
                    }}
                    onCancel={(event) => {
                        event.preventDefault();
                        handleBackToEditing();
                    }}
                    className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-xl border border-sky-dark/25 bg-paper p-0 text-ink shadow-2xl backdrop:bg-ink/35 backdrop:backdrop-blur-sm"
                >
                    <section
                        aria-labelledby="character-confirmation-title"
                        className="space-y-6 p-5 sm:p-8"
                    >
                        <div>
                            <p className="mb-1 text-sm font-bold uppercase tracking-widest text-sky-dark">
                                Review, raider
                            </p>
                            <h2
                                id="character-confirmation-title"
                                className="font-serif text-3xl font-bold text-ink"
                            >
                                Confirm your character
                            </h2>
                        </div>

                        <article className="flex flex-col overflow-hidden rounded-xl border border-sky-dark/25 bg-sky-dark/5 shadow-sm sm:flex-row">
                            <div className="relative h-24 w-full shrink-0 bg-sky-dark/10 sm:aspect-2/1 sm:h-auto sm:w-1/4">
                                <Image
                                    src={getWingkinPortraitPath(
                                        characterToConfirm.wingkin,
                                        characterToConfirm.portraitVariation,
                                        characterToConfirm.portraitColor,
                                    )}
                                    alt={`${characterToConfirm.wingkin} portrait, color ${characterToConfirm.portraitColor}`}
                                    fill
                                    unoptimized
                                    sizes="(min-width: 640px) 25vw, 100vw"
                                    className="object-contain"
                                    style={{ imageRendering: "pixelated" }}
                                />
                            </div>
                            <div className="min-w-0 flex-1 space-y-4 p-5 text-ink/80">
                                <div className="border-b border-sky-dark/15 pb-3">
                                    <h3 className="font-serif text-3xl font-bold text-ink">
                                        {characterToConfirm.name}
                                    </h3>
                                    <p className="mt-1 text-base font-semibold text-sky-dark">
                                        {characterToConfirm.wingkin} - {characterToConfirm.jobClass}
                                    </p>
                                </div>
                                <ul
                                    aria-label="Roleplay trait terms"
                                    className="flex flex-wrap gap-2"
                                >
                                    {confirmationRoleplayTerms.map((term, index) => (
                                        <li
                                            key={`${index}-${term}`}
                                            className="inline-block rounded-md border border-sky-dark/30 bg-sky/20 px-1.5 py-0.5 text-sky-dark"
                                        >
                                            {term}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </article>

                        {saveError && (
                            <p
                                role="alert"
                                className="rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-ink"
                            >
                                {saveError}
                            </p>
                        )}

                        <div className="flex flex-wrap gap-3">
                            <button
                                type="button"
                                onClick={handleConfirmSave}
                                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-sky-dark px-6 py-3 font-bold text-white shadow-sm transition-colors hover:bg-sky focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-dark"
                            >
                                Confirm and Save
                            </button>
                            <button
                                type="button"
                                onClick={handleBackToEditing}
                                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-sky-dark/40 px-6 py-3 font-bold text-sky-dark transition-colors hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-dark"
                            >
                                Back to Editing
                            </button>
                        </div>
                    </section>
                </dialog>
            )}
            <form
                ref={formRef}
                onSubmit={handleSubmit}
                hidden={characterToConfirm !== null}
                className="space-y-10"
            >
                <WingkinSelection
                    key={`wingkin-${selectionKey}`}
                    value={wingkin}
                    onChange={handleWingkinChange}
                    portraitVariation={portraitVariation}
                    onPortraitVariationChange={setPortraitVariation}
                    portraitColor={portraitColor}
                    onPortraitColorChange={setPortraitColor}
                />
                <MotivationSelection key={`motivation-${selectionKey}`} value={motivation} onChange={setMotivation} />
                <RoleplayTraitsFields
                    key={`traits-${selectionKey}`}
                    motivation={motivation}
                    values={roleplayTraitValues}
                    onChange={handleRoleplayTraitChange}
                />
                <JobClassSelection key={`job-class-${selectionKey}`} value={jobClass} onChange={setJobClass} />
                <CharacterNameField key={`name-${selectionKey}`} />

                {saveError && (
                    <p
                        role="alert"
                        className="rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-ink"
                    >
                        {saveError}
                    </p>
                )}

                <div className="flex flex-wrap gap-3">
                    <button
                        type="submit"
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-sky-dark px-6 py-3 font-bold text-white shadow-sm transition-colors hover:bg-sky focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-dark"
                    >
                        Create character
                    </button>
                    <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-sky-dark/40 px-6 py-3 font-bold text-sky-dark transition-colors hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-dark"
                    >
                        <FiRotateCcw aria-hidden="true" />
                        Reset
                    </button>
                </div>
            </form>
        </div>
    );
}
