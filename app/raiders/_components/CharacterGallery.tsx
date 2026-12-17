"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import {
    deleteCharacter,
    loadCharacters,
    getWingkinPortraitPath,
    hasWideWingkinPortrait,
    getRoleplayTraitTerms,
    type SavedCharacter,
    WINGKIN_OPTIONS,
    type Wingkin,
} from "@/util/characters";
import { JOB_CLASS_DATA } from "@/util/job-classes/registry";

const wingkinByName: Record<Wingkin, (typeof WINGKIN_OPTIONS)[number]> = {
    Avia: WINGKIN_OPTIONS[0],
    Draco: WINGKIN_OPTIONS[1],
    Lepido: WINGKIN_OPTIONS[2],
    Chiro: WINGKIN_OPTIONS[3],
};

function getErrorMessage(error: unknown, fallback: string) {
    return error instanceof Error ? error.message : fallback;
}

export default function CharacterGallery() {
    const [characters, setCharacters] = useState<SavedCharacter[] | null>(null);
    const [storageError, setStorageError] = useState<string | null>(null);

    useEffect(() => {
        try {
            setCharacters(loadCharacters());
        } catch (error) {
            setStorageError(
                getErrorMessage(error, "Could not read characters from local storage."),
            );
        }
    }, []);

    function handleDelete(character: SavedCharacter) {
        if (!window.confirm(`Delete ${character.name}? This cannot be undone.`)) {
            return;
        }

        try {
            setCharacters(deleteCharacter(character.id));
            setStorageError(null);
        } catch (error) {
            setStorageError(
                `Unable to delete ${character.name}: ${getErrorMessage(
                    error,
                    "Could not update local storage.",
                )}`,
            );
        }
    }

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
                    <p className="mt-2 text-ink/70">Create your first raider.</p>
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
                <div className="grid gap-5">
                    {characters.map((character) => {
                        const wingkin = wingkinByName[character.wingkin];
                        const hasWidePortrait = hasWideWingkinPortrait(character.wingkin);
                        const classStats = JOB_CLASS_DATA[character.jobClass].stats;
                        const roleplayTraitTerms = [
                            ...classStats.roleplayTraitTerms,
                            ...getRoleplayTraitTerms(character.roleplayTraits),
                        ];

                        return (
                            <article key={character.id} className="relative">
                                <Link
                                    href={`/raiders/${encodeURIComponent(character.id)}`}
                                    aria-label={`View ${character.name} character sheet`}
                                    className="flex flex-col overflow-hidden rounded-xl border border-sky-dark/25 bg-sky-dark/5 shadow-sm transition-colors hover:border-sky-dark/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-dark sm:flex-row"
                                >
                                    <div className="relative h-20 w-full shrink-0 sm:aspect-2/1 sm:h-auto sm:w-1/4">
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
                                            className={`object-contain ${
                                                hasWidePortrait
                                                    ? "!left-[-25%] !w-[150%] !max-w-none"
                                                    : ""
                                            }`}
                                            style={{ imageRendering: "pixelated" }}
                                        />
                                    </div>
                                    <div className="min-w-0 flex-1 space-y-4 p-5 text-ink/80 sm:pl-[calc(6.25%+1.25rem)]">
                                        <div className="border-b border-sky-dark/15 pb-3 pr-24">
                                            <div>
                                                <h2 className="font-serif text-3xl font-bold text-ink">
                                                    {character.name}
                                                </h2>
                                                <p className="mt-1 text-base font-semibold text-sky-dark">
                                                    {character.wingkin} - {character.jobClass}
                                                </p>
                                            </div>
                                        </div>
                                        <ul
                                            aria-label="Roleplay trait terms"
                                            className="flex flex-wrap gap-2"
                                        >
                                            {roleplayTraitTerms.map((term, index) => (
                                                <li
                                                    key={`${index}-${term}`}
                                                    className="inline-block rounded-md border border-sky-dark/30 bg-sky/20 px-1.5 py-0.5 text-sky-dark"
                                                >
                                                    {term}
                                                </li>
                                            ))}
                                        </ul>
                                        <section aria-label="Dycen collection">
                                            <h3 className="mb-2 font-semibold text-ink">Dycen</h3>
                                            <ul className="flex flex-wrap gap-2">
                                                {character.dycen.map((die, dieIndex) => (
                                                    <li
                                                        key={`${die.numberOfFaces}-${dieIndex}`}
                                                        className="rounded-lg border border-sky-dark/25 bg-paper px-3 py-2"
                                                    >
                                                        <span className="font-semibold text-sky-dark">
                                                            d{die.numberOfFaces}:
                                                        </span>{" "}
                                                        <span className="text-sm text-ink/75">
                                                            {die.faces.join(", ")}
                                                        </span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </section>
                                    </div>
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => handleDelete(character)}
                                    aria-label={`Delete ${character.name}`}
                                    className="absolute right-4 top-[5.75rem] z-10 inline-flex items-center gap-2 rounded-lg border border-red-700/40 bg-paper px-3 py-2 text-base font-semibold text-red-800 transition-colors hover:bg-red-700/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-800 sm:top-4 cursor-pointer"
                                >
                                    <FiTrash2 aria-hidden="true" />
                                    Delete
                                </button>
                            </article>
                        );
                    })}
                </div>
            )}
        </section>
    );
}
