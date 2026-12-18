"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiArrowLeft, FiDownload, FiRotateCcw, FiTrash2 } from "react-icons/fi";
import { GiCrossedSwords, GiPeaceDove } from "react-icons/gi";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import ClassArtCard from "@/components/ui/ClassArtCard";
import ClassArtUpgradeToggle from "@/components/ui/ClassArtUpgradeToggle";
import Tooltip from "@/components/ui/Tooltip";
import {
    getWingkinPortraitPath,
    getWingkinTokenPath,
    hasWideWingkinPortrait,
    loadCharacters,
    MOTIVATION_OPTIONS,
    type SavedCharacter,
    updateCharacter,
} from "@/util/characters";
import CombatTrackers from "./CombatTrackers";
import CombatActions from "./CombatActions";
import CharacterSheetExtras from "./CharacterSheetExtras";
import JobClassStats from "@/util/job-classes/JobClassStats";
import { JOB_CLASS_DATA } from "@/util/job-classes/registry";
import { resolveClassUpgrade } from "@/util/job-classes/upgrades";
import { createCharacterPdf } from "@/util/characterPdf";

type CharacterSheetProps = {
    characterId: string;
};

function getErrorMessage(error: unknown) {
    return error instanceof Error ? error.message : "Could not read characters from local storage.";
}

const traitTermClassName =
    "inline-block rounded-md border border-sky-dark/30 bg-sky/20 px-1.5 py-0.5 text-sky-dark";
const BASE_ACTION_COUNT = 2;
const ROUND_TYPES = [
    { id: "standard-single", label: "Standard single", actions: 2, mvMultiplier: 1, mvBonus: 0 },
    { id: "standard-double", label: "Standard double", actions: 3, mvMultiplier: 2, mvBonus: 0 },
    { id: "counter", label: "Counter", actions: 2, mvMultiplier: 1, mvBonus: 2 },
    { id: "chase-counter", label: "Chase counter", actions: 2, mvMultiplier: 2, mvBonus: 0 },
    { id: "panic", label: "Panic", actions: 1, mvMultiplier: 1, mvBonus: 0 },
    { id: "fixation-other", label: "Fixation (not focused)", actions: 2, mvMultiplier: 1, mvBonus: 0 },
    { id: "fixation-random", label: "Fixation (random focus)", actions: 4, mvMultiplier: 1, mvBonus: 0 },
    { id: "fixation-selected", label: "Fixation (selected focus)", actions: 3, mvMultiplier: 1, mvBonus: 0 },
    { id: "duo", label: "Duo (paired)", actions: null, mvMultiplier: 1, mvBonus: 0 },
    { id: "duo-odd", label: "Duo (odd player)", actions: 3, mvMultiplier: 1, mvBonus: 0 },
] as const;
type RoundType = (typeof ROUND_TYPES)[number];

export default function CharacterSheet({ characterId }: CharacterSheetProps) {
    const reduceMotion = useReducedMotion();
    const [character, setCharacter] = useState<SavedCharacter | null | undefined>();
    const [storageError, setStorageError] = useState<string | null>(null);
    const [activeCombat, setActiveCombat] = useState(false);
    const [roundType, setRoundType] = useState<RoundType>(ROUND_TYPES[0]);
    const [duoShare, setDuoShare] = useState(2);
    const [combatMovement, setCombatMovement] = useState({ count: 0, remaining: 0 });
    const [combatActions, setCombatActions] = useState({
        count: BASE_ACTION_COUNT,
        remaining: BASE_ACTION_COUNT,
    });
    const [trackerError, setTrackerError] = useState<string | null>(null);
    const [generatingPdf, setGeneratingPdf] = useState(false);

    useEffect(() => {
        try {
            setCharacter(loadCharacters().find((saved) => saved.id === characterId) ?? null);
            setStorageError(null);
        } catch (error) {
            setCharacter(null);
            setStorageError(getErrorMessage(error));
        }
    }, [characterId]);

    const backToRoster = (
        <Link
            href="/raiders"
            className="inline-flex items-center gap-2 rounded-md text-sm font-semibold text-sky-dark underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-dark"
        >
            <FiArrowLeft aria-hidden="true" />
            Back to roster
        </Link>
    );

    function handleCombatCharacterChange(updatedCharacter: SavedCharacter): boolean {
        try {
            updateCharacter(updatedCharacter);
            setCharacter(updatedCharacter);
            setTrackerError(null);
            return true;
        } catch (error) {
            setTrackerError(
                error instanceof Error
                    ? error.message
                    : "Could not save combat trackers to local storage.",
            );
            return false;
        }
    }

    if (character === undefined) {
        return (
            <section className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8">
                <div className="mb-6">{backToRoster}</div>
                <p role="status" className="text-ink/70">
                    Loading character sheet...
                </p>
            </section>
        );
    }

    if (storageError || !character) {
        return (
            <section className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8">
                <div className="mb-6">{backToRoster}</div>
                <h1 className="font-serif text-4xl font-bold text-ink">
                    {storageError ? "Unable to load character" : "Character not found"}
                </h1>
                <p role={storageError ? "alert" : undefined} className="mt-3 text-ink/75">
                    {storageError ??
                        "This character may have been deleted or is not saved in this browser."}
                </p>
            </section>
        );
    }

    const classData = JOB_CLASS_DATA[character.jobClass];
    const motivation = MOTIVATION_OPTIONS.find(
        (option) => option.name === character.motivation,
    );
    const stats = classData.stats;
    const selectedUpgrades = (classData.classUpgrades ?? []).filter(({ roll }) =>
        character.upgrades.includes(roll),
    );
    const baseMvCount = Number(stats.mv);
    const initialMovementCount =
        Number.isSafeInteger(baseMvCount) && baseMvCount >= 0 ? baseMvCount : 0;
    const layoutTransition = reduceMotion
        ? { duration: 0 }
        : { type: "spring" as const, stiffness: 350, damping: 32 };
    const currentCharacter = character;

    function resetRound(round: RoundType, share: number) {
        const movement = initialMovementCount * round.mvMultiplier + round.mvBonus;
        const actions = round.actions ?? share;
        setCombatMovement({ count: movement, remaining: movement });
        setCombatActions({ count: actions, remaining: actions });
        setTrackerError(null);
    }

    function removeUpgrade(roll: number) {
        handleCombatCharacterChange({
            ...currentCharacter,
            upgrades: currentCharacter.upgrades.filter(
                (selectedRoll) => selectedRoll !== roll,
            ),
        });
    }

    async function downloadPdf() {
        setGeneratingPdf(true);
        setTrackerError(null);
        try {
            const blob = await createCharacterPdf(
                currentCharacter,
                classData,
                getWingkinPortraitPath(
                    currentCharacter.wingkin,
                    currentCharacter.portraitVariation,
                    currentCharacter.portraitColor,
                ),
            );
            const url = URL.createObjectURL(blob);
            const anchor = document.createElement("a");
            anchor.href = url;
            anchor.download =
                `${currentCharacter.name.toLowerCase().replace(/\s+/g, "-")}-character-sheet.pdf`;
            document.body.append(anchor);
            anchor.click();
            anchor.remove();
            window.setTimeout(() => URL.revokeObjectURL(url), 0);
        } catch (error) {
            setTrackerError(
                error instanceof Error
                    ? error.message
                    : "Could not generate the character PDF.",
            );
        } finally {
            setGeneratingPdf(false);
        }
    }

    return (
        <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                {backToRoster}
                <div className="flex flex-wrap gap-2">
                    <a
                        href={getWingkinTokenPath(
                            character.wingkin,
                            character.portraitVariation,
                            character.portraitColor,
                        )}
                        download={`${character.name.toLowerCase().replace(/\s+/g, "-")}-token.png`}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-sky-dark/30 px-3 py-2 text-sm font-semibold text-sky-dark transition-colors hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                    >
                        <FiDownload aria-hidden="true" />
                        Download Token
                    </a>
                    <button
                        type="button"
                        onClick={downloadPdf}
                        disabled={generatingPdf}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-sky-dark/30 px-3 py-2 text-sm font-semibold text-sky-dark transition-colors hover:bg-sky-dark/10 disabled:cursor-wait disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                    >
                        <FiDownload aria-hidden="true" />
                        {generatingPdf ? "Generating PDF..." : "Download PDF"}
                    </button>
                </div>
            </div>

            <motion.header
                layout
                transition={layoutTransition}
                className={`mb-8 flex flex-col overflow-hidden rounded-xl border shadow-sm transition-colors sm:flex-row sm:flex-wrap ${
                    activeCombat
                        ? "border-amber-500/70 bg-amber-500/10 ring-2 ring-amber-500/30"
                        : "border-sky-dark/25 bg-sky-dark/5"
                }`}
            >
                <motion.div
                    layout
                    transition={layoutTransition}
                    className="pointer-events-none relative z-10 aspect-square w-full shrink-0 sm:w-1/3 sm:self-end"
                >
                    <Image
                        src={getWingkinPortraitPath(
                            character.wingkin,
                            character.portraitVariation,
                            character.portraitColor,
                        )}
                        alt={`${character.wingkin} portrait, color ${character.portraitColor}`}
                        fill
                        unoptimized
                        priority
                        sizes="(min-width: 640px) 33vw, 100vw"
                        className={`object-contain ${
                            hasWideWingkinPortrait(character.wingkin)
                                ? "left-[-25%]! w-[150%]! max-w-none! sm:left-[-39%]!"
                                : ""
                        }`}
                        style={{ imageRendering: "pixelated" }}
                    />
                </motion.div>
                <motion.div
                    layout
                    transition={layoutTransition}
                    className="relative z-20 flex min-w-0 flex-1 flex-col justify-center p-6 sm:p-8"
                >
                    <motion.div
                        layout
                        transition={layoutTransition}
                        className="mb-4 flex flex-wrap items-center justify-end gap-2"
                    >
                        {activeCombat && (
                            <>
                                <label className="min-w-0 flex-1 sm:flex-none">
                                    <span className="sr-only">Round type</span>
                                    <select
                                        value={roundType.id}
                                        onChange={(event) => {
                                            const nextRound = ROUND_TYPES.find(
                                                (round) => round.id === event.currentTarget.value,
                                            );
                                            if (!nextRound) {
                                                setTrackerError("Invalid round type selected.");
                                                return;
                                            }
                                            setRoundType(nextRound);
                                            resetRound(nextRound, duoShare);
                                        }}
                                        className="w-full rounded-lg border border-amber-500/50 bg-paper px-3 py-2 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 sm:w-56"
                                    >
                                        {ROUND_TYPES.map((round) => (
                                            <option key={round.id} value={round.id}>
                                                {round.label}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                                <Tooltip content="Reset round">
                                    <button
                                        type="button"
                                        aria-label="Reset round"
                                        onClick={() => resetRound(roundType, duoShare)}
                                        className="flex size-10 shrink-0 items-center justify-center rounded-full border border-amber-500/50 text-ink hover:bg-amber-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                                    >
                                        <FiRotateCcw className="size-5" aria-hidden="true" />
                                    </button>
                                </Tooltip>
                            </>
                        )}
                        <Tooltip content={activeCombat ? "End combat" : "Start combat"}>
                            <button
                                type="button"
                                aria-label={activeCombat ? "End combat" : "Start combat"}
                                aria-pressed={activeCombat}
                                onClick={() => {
                                    if (!activeCombat) {
                                        setRoundType(ROUND_TYPES[0]);
                                        setDuoShare(2);
                                        resetRound(ROUND_TYPES[0], 2);
                                    }
                                    setActiveCombat(!activeCombat);
                                    setTrackerError(null);
                                }}
                                className={`flex size-14 shrink-0 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                                    activeCombat
                                        ? "bg-amber-600 text-white hover:bg-amber-700 focus-visible:outline-amber-500"
                                        : "border border-sky-dark/40 text-sky-dark hover:bg-sky-dark/10 focus-visible:outline-sky-dark"
                                }`}
                            >
                                {activeCombat
                                    ? <GiPeaceDove className="size-7" aria-hidden="true" />
                                    : <GiCrossedSwords className="size-7" aria-hidden="true" />}
                            </button>
                        </Tooltip>
                        {activeCombat && roundType.id === "duo" && (
                            <label className="flex w-full items-center justify-end gap-2 text-sm text-ink">
                                Your share of 4 shared actions
                                <select
                                    value={duoShare}
                                    onChange={(event) => {
                                        const share = Number(event.currentTarget.value);
                                        if (!Number.isInteger(share) || share < 0 || share > 4) {
                                            setTrackerError("Invalid duo action share.");
                                            return;
                                        }
                                        const spent =
                                            combatActions.count - combatActions.remaining;
                                        if (share < spent) {
                                            setTrackerError(
                                                "Your share cannot be less than the actions already used. Reset the round to change it.",
                                            );
                                            return;
                                        }
                                        setDuoShare(share);
                                        setCombatActions({
                                            count: share,
                                            remaining: share - spent,
                                        });
                                        setTrackerError(null);
                                    }}
                                    className="rounded-lg border border-amber-500/50 bg-paper px-2 py-1 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                                >
                                    {[0, 1, 2, 3, 4].map((share) => (
                                        <option key={share} value={share}>
                                            {share}
                                        </option>
                                    ))}
                                </select>
                            </label>
                        )}
                        {activeCombat &&
                            (roundType.id === "counter" || roundType.id === "chase-counter") && (
                                <p className="w-full text-right text-sm text-ink/80">
                                    Add 2 actions if you take no damage
                                    {roundType.id === "chase-counter" ? " from either telegraph" : ""}.
                                </p>
                            )}
                    </motion.div>
                    <CombatTrackers
                        key={character.id}
                        characterDetails={
                            <>
                                <h1 className="font-serif text-4xl font-bold text-ink sm:text-5xl">
                                    {character.name}
                                </h1>
                                <p className="mt-2 text-lg font-semibold text-sky-dark">
                                    <Link
                                        href={`/rulebook/resources/job-classes/${encodeURIComponent(
                                            character.jobClass.toLowerCase(),
                                        )}`}
                                        className="underline decoration-sky-dark/40 underline-offset-4 hover:decoration-sky-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                                    >
                                        {classData.name}
                                    </Link>
                                    : {classData.subtitle}
                                </p>
                            </>
                        }
                        character={character}
                        hp={character.currentHp ?? stats.hp}
                        maxHp={stats.hp}
                        baseMv={stats.mv}
                        movementCount={combatMovement.count}
                        remainingMovement={combatMovement.remaining}
                        onMovementChange={(count, remaining) =>
                            setCombatMovement({ count, remaining })
                        }
                        actionCount={combatActions.count}
                        baseActionCount={BASE_ACTION_COUNT}
                        remainingActions={combatActions.remaining}
                        onActionsChange={(count, remaining) =>
                            setCombatActions({ count, remaining })
                        }
                        roleplayTraitDescription={stats.roleplayTraitDescription}
                        active={activeCombat}
                        onCharacterChange={handleCombatCharacterChange}
                    />
                    {trackerError && (
                        <p role="alert" className="mt-3 text-sm text-red-700 dark:text-red-300">
                            {trackerError}
                        </p>
                    )}
                </motion.div>
                <AnimatePresence initial={false}>
                    {activeCombat && (
                        <CombatActions
                            classData={classData}
                            upgradeRolls={character.upgrades}
                        />
                    )}
                </AnimatePresence>
            </motion.header>

            <section
                aria-labelledby="crystals-title"
                className="mb-8 rounded-xl border border-sky-dark/25 bg-sky-dark/5 p-5"
            >
                <div className="flex items-center justify-between gap-4">
                    <h2 id="crystals-title" className="font-serif text-2xl font-bold text-ink">
                        Crystals
                    </h2>
                    <label className="flex items-center gap-2 text-sm font-semibold text-ink">
                        Balance
                        <input
                            id="crystals-balance"
                            type="number"
                            min="0"
                            step="1"
                            value={character.crystals}
                            onChange={(event) => {
                                const value = Number(event.currentTarget.value);
                                if (!Number.isSafeInteger(value) || value < 0) return;
                                handleCombatCharacterChange({ ...character, crystals: value });
                            }}
                            className="w-28 rounded-md border border-sky-dark/30 bg-paper px-3 py-2 text-right text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                        />
                    </label>
                </div>
            </section>

            <CharacterSheetExtras
                character={character}
                classData={classData}
                onCharacterChange={handleCombatCharacterChange}
            />

            <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
                <div className="space-y-8">
                    <section aria-labelledby="motivation-title">
                        <h2
                            id="motivation-title"
                            className="mb-3 font-serif text-2xl font-bold text-ink"
                        >
                            Motivation
                        </h2>
                        <article className="rounded-xl border border-sky-dark/25 bg-sky-dark/5 p-5">
                            <h3 className="font-serif text-xl font-bold text-sky-dark">
                                {character.motivation}
                            </h3>
                            <p className="mt-2 text-ink/80">{motivation?.flavorText}</p>
                            <p className="mt-2 font-semibold text-ink">{motivation?.effect}</p>
                        </article>
                    </section>

                    <section aria-labelledby="roleplay-traits-title">
                        <h2
                            id="roleplay-traits-title"
                            className="mb-3 font-serif text-2xl font-bold text-ink"
                        >
                            Roleplay traits
                        </h2>
                        <article className="rounded-xl border border-sky-dark/25 bg-sky-dark/5 p-5">
                            <h3 className="font-serif text-lg font-bold text-ink">
                                Character trait
                            </h3>
                            <p className="mt-3 font-serif text-lg leading-8 text-ink/80">
                                You are a{" "}
                                <span className={traitTermClassName}>
                                    {character.roleplayTraits.positiveAdjective}
                                </span>
                                ,{" "}
                                <span className={traitTermClassName}>
                                    {character.roleplayTraits.negativeAdjective}
                                </span>{" "}
                                <span className={traitTermClassName}>
                                    {character.roleplayTraits.professionNoun}
                                </span>{" "}
                                that{" "}
                                <span className={traitTermClassName}>
                                    {character.roleplayTraits.talentPhrase}
                                </span>
                                .
                            </p>
                        </article>

                        {character.roleplayTraits.roleplayerTrait && (
                            <article className="mt-4 rounded-xl border border-sky-dark/25 bg-sky-dark/5 p-5">
                                <h3 className="font-serif text-lg font-bold text-ink">
                                    Roleplayer bonus trait
                                </h3>
                                <p className="mt-3 font-serif text-lg leading-8 text-ink/80">
                                    Your allies regard you as a{" "}
                                    <span className={traitTermClassName}>
                                        {character.roleplayTraits.roleplayerTrait.positiveAdjective}
                                    </span>{" "}
                                    <span className={traitTermClassName}>
                                        {character.roleplayTraits.roleplayerTrait.positiveNoun}
                                    </span>{" "}
                                    that has the ability to{" "}
                                    <span className={traitTermClassName}>
                                        {character.roleplayTraits.roleplayerTrait.actionPhrase}
                                    </span>
                                    .
                                </p>
                            </article>
                        )}

                        <JobClassStats
                            hp={stats.hp}
                            mv={stats.mv}
                            roleplayTraitDescription={stats.roleplayTraitDescription}
                            display="roleplay-trait"
                        />
                    </section>
                </div>

                <section aria-labelledby="class-arts-title">
                    <h2
                        id="class-arts-title"
                        className="mb-4 font-serif text-2xl font-bold text-ink"
                    >
                        Class arts
                    </h2>
                    <div className="grid grid-cols-1 items-start gap-4">
                        {classData.classArts.map((baseArt) => {
                            const upgrade = selectedUpgrades.find(
                                (entry) =>
                                    !("art" in entry) &&
                                    entry.baseArtType === baseArt.artType,
                            );
                            if (upgrade) {
                                return (
                                    <ClassArtUpgradeToggle
                                        key={baseArt.id}
                                        baseArt={baseArt}
                                        upgradedArt={resolveClassUpgrade(
                                            classData.classArts,
                                            upgrade,
                                        )}
                                        initialShowUpgrade
                                        expandable
                                        footerAction={
                                            <button
                                                type="button"
                                                onClick={() => removeUpgrade(upgrade.roll)}
                                                className="inline-flex cursor-pointer items-center gap-2 rounded-md px-3 py-1 text-sm font-semibold text-red-700 hover:bg-red-500/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                                            >
                                                <FiTrash2 aria-hidden="true" />
                                                Remove upgrade
                                            </button>
                                        }
                                    />
                                );
                            }
                            const { content, ...art } = baseArt;

                            return (
                                <ClassArtCard key={art.id} {...art} expandable>
                                    {content}
                                </ClassArtCard>
                            );
                        })}
                        {selectedUpgrades
                            .filter((upgrade) => "art" in upgrade)
                            .map((upgrade) => {
                                const resolvedArt = resolveClassUpgrade(
                                    classData.classArts,
                                    upgrade,
                                );
                                const { content, ...art } = resolvedArt;
                                return (
                                    <ClassArtCard
                                        key={`upgrade-${upgrade.roll}`}
                                        {...art}
                                        upgraded
                                        expandable
                                        footerAction={
                                            <button
                                                type="button"
                                                onClick={() => removeUpgrade(upgrade.roll)}
                                                className="inline-flex cursor-pointer items-center gap-2 rounded-md px-3 py-1 text-sm font-semibold text-red-700 hover:bg-red-500/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                                            >
                                                <FiTrash2 aria-hidden="true" />
                                                Remove upgrade
                                            </button>
                                        }
                                    >
                                        {content}
                                    </ClassArtCard>
                                );
                            })}
                    </div>
                </section>
            </div>

        </div>
    );
}
