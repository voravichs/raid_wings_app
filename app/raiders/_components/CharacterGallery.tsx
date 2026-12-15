"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiPlus } from "react-icons/fi";
import {
    loadCharacters,
    MOTIVATION_OPTIONS,
    getWingkinPortraitPath,
    type Motivation,
    type SavedCharacter,
    WINGKIN_OPTIONS,
    type Wingkin,
} from "@/util/characters";

const wingkinByName: Record<Wingkin, (typeof WINGKIN_OPTIONS)[number]> = {
    Avia: WINGKIN_OPTIONS[0],
    Draco: WINGKIN_OPTIONS[1],
    Lepido: WINGKIN_OPTIONS[2],
    Chiro: WINGKIN_OPTIONS[3],
};

const motivationByName: Record<Motivation, (typeof MOTIVATION_OPTIONS)[number]> = {
    Leader: MOTIVATION_OPTIONS[0],
    "Battle-Hungry": MOTIVATION_OPTIONS[1],
    Looter: MOTIVATION_OPTIONS[2],
    Newbie: MOTIVATION_OPTIONS[3],
    Veteran: MOTIVATION_OPTIONS[4],
    Roleplayer: MOTIVATION_OPTIONS[5],
};

function getRoleplayTraitText(character: SavedCharacter) {
    const traits = character.roleplayTraits;
    return `You are a ${traits.positiveAdjective}, ${traits.negativeAdjective} ${traits.professionNoun} that ${traits.talentVerb} ${traits.adverb}.`;
}

function getRoleplayerTraitText(character: SavedCharacter) {
    const traits = character.roleplayTraits.roleplayerTrait;
    if (!traits) {
        return null;
    }

    return `Your allies regard you as a ${traits.positiveAdjective} ${traits.positiveNoun} that has the ability to ${traits.actionVerb} ${traits.pluralNoun} ${traits.adverb}.`;
}

function getErrorMessage(error: unknown) {
    return error instanceof Error ? error.message : "Could not read characters from local storage.";
}

export default function CharacterGallery() {
    const [characters, setCharacters] = useState<SavedCharacter[] | null>(null);
    const [storageError, setStorageError] = useState<string | null>(null);

    useEffect(() => {
        try {
            setCharacters(loadCharacters());
        } catch (error) {
            setStorageError(getErrorMessage(error));
        }
    }, []);

    return (
        <section className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8">
            <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="mb-1 text-sm font-bold uppercase tracking-widest text-sky-dark">
                        Your roster
                    </p>
                    <h1 className="font-serif text-4xl font-bold text-ink sm:text-5xl">
                        Raiders
                    </h1>
                    <p className="mt-3 max-w-2xl text-ink/75">
                        Create and keep track of your characters. Your roster is saved in this browser.
                    </p>
                </div>
                <Link
                    href="/raiders/create"
                    aria-label="Create a character"
                    className="inline-flex size-14 items-center justify-center rounded-full bg-sky-dark text-white shadow-md transition-transform hover:scale-105 hover:bg-sky focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-dark"
                >
                    <FiPlus aria-hidden="true" className="size-8" />
                </Link>
            </header>

            {storageError && (
                <p role="alert" className="mb-6 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-ink">
                    Unable to load your saved characters: {storageError}
                </p>
            )}

            {characters === null && !storageError && (
                <p className="text-ink/70">Loading your roster...</p>
            )}

            {characters?.length === 0 && !storageError && (
                <div className="rounded-2xl border border-dashed border-sky-dark/40 bg-sky-dark/5 px-6 py-12 text-center">
                    <h2 className="font-serif text-2xl font-bold text-ink">Your roster is empty</h2>
                    <p className="mt-2 text-ink/70">Create your first raider and prepare to take flight.</p>
                    <Link
                        href="/raiders/create"
                        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-sky-dark px-5 py-3 font-semibold text-white transition-colors hover:bg-sky focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-dark"
                    >
                        <FiPlus aria-hidden="true" />
                        Create a character
                    </Link>
                </div>
            )}

            {characters && characters.length > 0 && (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {characters.map((character) => {
                        const wingkin = wingkinByName[character.wingkin];
                        const motivation = motivationByName[character.motivation];
                        const roleplayerTrait = getRoleplayerTraitText(character);

                        return (
                            <article
                                key={character.id}
                                className="flex flex-col overflow-hidden rounded-xl border border-sky-dark/25 bg-sky-dark/5 shadow-sm sm:flex-row"
                            >
                                <div className="relative h-40 w-full shrink-0 bg-sky-dark/10 sm:aspect-square sm:h-auto sm:w-1/4">
                                    <Image
                                        src={getWingkinPortraitPath(
                                            character.wingkin,
                                            character.portraitVariation,
                                            character.portraitColor,
                                        )}
                                        alt={`${wingkin.name} portrait, color ${character.portraitColor}`}
                                        fill
                                        unoptimized
                                        sizes="(min-width: 640px) 25vw, 100vw"
                                        className="object-contain p-2"
                                        style={{ imageRendering: "pixelated" }}
                                    />
                                </div>
                                <div className="min-w-0 flex-1 space-y-4 p-5 text-ink/80">
                                    <div className="border-b border-sky-dark/15 pb-3">
                                        <h2 className="font-serif text-2xl font-bold text-ink">
                                            {character.name}
                                        </h2>
                                        <p className="mt-1 text-sm font-semibold text-sky-dark">
                                            {character.wingkin} - {character.jobClass}
                                        </p>
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold uppercase tracking-wide text-ink/60">
                                            Motivation: {character.motivation}
                                        </h3>
                                        <p className="mt-1 text-sm">{motivation.effect}</p>
                                    </div>
                                    <p className="border-l-2 border-sky-dark/40 pl-3 text-sm italic">
                                        "{getRoleplayTraitText(character)}"
                                    </p>
                                    {roleplayerTrait && (
                                        <p className="border-l-2 border-sky-dark/40 pl-3 text-sm italic">
                                            "{roleplayerTrait}"
                                        </p>
                                    )}
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}
        </section>
    );
}
