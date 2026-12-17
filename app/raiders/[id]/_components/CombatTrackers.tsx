"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FaDiceD6 } from "react-icons/fa6";
import { FiCheck, FiEdit2, FiPlus, FiTrash2, FiX } from "react-icons/fi";
import { dycenData } from "@/app/rulebook/resources/tables/dycen/dycenData";
import PolyhedralRoller from "@/components/dice/PolyhedralRoller";
import JobClassStats from "@/util/job-classes/JobClassStats";
import type { SavedCharacter } from "@/util/characters";
import type { DycenShape } from "@/util/dycen";

const lootShapes = Array.from(new Set(dycenData.map((entry) => entry.numberOfFaces)));

type CombatTrackersProps = {
    characterDetails: ReactNode;
    character: SavedCharacter;
    hp: number;
    maxHp: number;
    baseMv: number | string;
    movementCount: number;
    remainingMovement: number;
    onMovementChange: (count: number, remaining: number) => void;
    actionCount: number;
    baseActionCount: number;
    remainingActions: number;
    onActionsChange: (count: number, remaining: number) => void;
    roleplayTraitDescription: ReactNode;
    active: boolean;
    onCharacterChange: (character: SavedCharacter) => boolean;
};

function DiceFaceEditor({ dieIndex, children }: { dieIndex: number; children: ReactNode }) {
    const id = useId();
    const triggerRef = useRef<HTMLButtonElement>(null);
    const popoverRef = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!open) return;

        function positionEditor() {
            const trigger = triggerRef.current;
            const popover = popoverRef.current;
            if (!trigger || !popover) return;

            const anchor = trigger.getBoundingClientRect();
            const panel = popover.getBoundingClientRect();
            const gap = 8;
            const right = anchor.right + gap;
            const leftSide = anchor.left - panel.width - gap;
            const fitsRight = right + panel.width <= window.innerWidth - gap;
            const fitsLeft = leftSide >= gap;
            const left = fitsRight
                ? right
                : fitsLeft
                  ? leftSide
                  : Math.max(gap, Math.min(anchor.left, window.innerWidth - panel.width - gap));
            const preferredTop = fitsRight || fitsLeft
                ? anchor.top
                : anchor.bottom + gap + panel.height <= window.innerHeight - gap
                  ? anchor.bottom + gap
                  : anchor.top - panel.height - gap;
            popover.style.left = `${left}px`;
            popover.style.top = `${Math.max(gap, Math.min(preferredTop, window.innerHeight - panel.height - gap))}px`;
        }

        positionEditor();
        window.addEventListener("resize", positionEditor);
        window.addEventListener("scroll", positionEditor, true);
        return () => {
            window.removeEventListener("resize", positionEditor);
            window.removeEventListener("scroll", positionEditor, true);
        };
    }, [open]);

    return (
        <>
            <button
                ref={triggerRef}
                type="button"
                popoverTarget={id}
                aria-label={`Edit Dycen ${dieIndex + 1} faces`}
                aria-controls={id}
                aria-expanded={open}
                className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-sky-dark/30 text-sky-dark hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
            >
                <FiEdit2 aria-hidden="true" />
            </button>
            <div
                ref={popoverRef}
                id={id}
                popover="auto"
                role="dialog"
                aria-label={`Edit Dycen ${dieIndex + 1} faces`}
                onToggle={(event) => setOpen(event.newState === "open")}
                onKeyDown={(event) => {
                    if (event.key === "Escape") {
                        event.preventDefault();
                        event.currentTarget.hidePopover();
                        triggerRef.current?.focus();
                    }
                }}
                style={{ position: "fixed", inset: "auto", margin: 0 }}
                className="z-50 max-h-[calc(100dvh-1rem)] w-48 max-w-[calc(100vw-1rem)] overflow-y-auto rounded-lg border border-sky-dark/30 bg-paper p-3 text-left text-ink shadow-lg"
            >
                <div className="mb-2 flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-ink">Edit Dycen faces</p>
                    <button
                        type="button"
                        aria-label="Close Dycen editor"
                        onClick={() => {
                            popoverRef.current?.hidePopover();
                            triggerRef.current?.focus();
                        }}
                        className="cursor-pointer rounded text-sky-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                    >
                        <FiX aria-hidden="true" />
                    </button>
                </div>
                <div className="grid grid-cols-3 gap-2">{children}</div>
            </div>
        </>
    );
}

function CharacterDieRoller({
    shape,
    faces,
    editor,
    onRemove,
    dieIndex,
    isEditing,
}: {
    shape: DycenShape;
    faces: readonly number[];
    editor: ReactNode;
    onRemove: () => void;
    dieIndex: number;
    isEditing: boolean;
}) {
    const [result, setResult] = useState<number | null>(null);

    return (
        <div className={`relative flex items-center justify-center ${isEditing ? "px-8" : ""}`}>
            {isEditing && (
                <button
                    type="button"
                    aria-label={`Remove Dycen ${dieIndex + 1} (d${shape})`}
                    onClick={onRemove}
                    className="absolute top-1/2 right-[calc(50%+2.25rem)] flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md border border-sky-dark/30 text-sky-dark hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark sm:right-[calc(50%+2.5rem)]"
                >
                    <FiTrash2 aria-hidden="true" />
                </button>
            )}
            <PolyhedralRoller
                shape={shape}
                faces={faces}
                onRoll={setResult}
                ariaLabel={shape === 6 ? `Roll Dycen ${dieIndex + 1} (d6)` : undefined}
                large={!isEditing}
            />
            {isEditing && (
                <div className="absolute top-1/2 left-[calc(50%+2.25rem)] -translate-y-1/2 sm:left-[calc(50%+2.5rem)]">
                    {editor}
                </div>
            )}
            <p role="status" aria-atomic="true" className="sr-only">
                {result === null ? "" : `Rolled: ${result}`}
            </p>
        </div>
    );
}

export default function CombatTrackers({
    characterDetails,
    character,
    hp,
    maxHp,
    baseMv,
    movementCount,
    remainingMovement,
    onMovementChange,
    actionCount,
    baseActionCount,
    remainingActions,
    onActionsChange,
    roleplayTraitDescription,
    active,
    onCharacterChange,
}: CombatTrackersProps) {
    const reduceMotion = useReducedMotion();
    const [isEditingDycen, setIsEditingDycen] = useState(false);
    const [drafts, setDrafts] = useState<Record<string, string>>({});
    const [selectedLootRoll, setSelectedLootRoll] = useState("");
    const [dieKeys, setDieKeys] = useState(() => character.dycen.map((_, index) => index));
    const nextDieKey = useRef(character.dycen.length);
    const selectedDycen = dycenData.find((entry) => String(entry.roll) === selectedLootRoll);
    const layoutTransition = reduceMotion
        ? { duration: 0 }
        : { type: "spring" as const, stiffness: 350, damping: 32 };
    const modeTransition = { duration: reduceMotion ? 0 : 0.25, ease: "easeInOut" as const };

    function modeAnimation(visible: boolean) {
        return { opacity: visible ? 1 : 0, y: visible || reduceMotion ? 0 : 6 };
    }

    function updateNumber(
        key: string,
        value: string,
        applyValue: (value: number) => SavedCharacter,
        minimum = 0,
    ) {
        setDrafts((current) => ({ ...current, [key]: value }));

        const numericValue = Number(value);
        if (
            value.trim() !== "" &&
            Number.isSafeInteger(numericValue) &&
            numericValue >= minimum
        ) {
            onCharacterChange(applyValue(numericValue));
        }
    }

    function clearDraft(key: string) {
        setDrafts((current) => {
            const nextDrafts = { ...current };
            delete nextDrafts[key];
            return nextDrafts;
        });
    }

    function removeDie(dieIndex: number) {
        const die = character.dycen[dieIndex];
        if (!window.confirm(`Remove Dycen ${dieIndex + 1} (d${die.numberOfFaces}) and its face values?`)) {
            return;
        }
        const saved = onCharacterChange({
            ...character,
            dycen: character.dycen.filter((_, index) => index !== dieIndex),
        });
        if (saved) {
            setDrafts((current) =>
                Object.fromEntries(Object.entries(current).filter(([key]) => !key.startsWith("die-"))),
            );
            setDieKeys((current) => current.filter((_, index) => index !== dieIndex));
        }
    }

    const hpKey = `hp-${character.id}`;
    const hpValue = drafts[hpKey] ?? String(hp);
    const baseMovementCount = Number(baseMv);
    const mvWingCount = active
        ? Math.max(0, movementCount)
        : Number.isSafeInteger(baseMovementCount) && baseMovementCount >= 0
          ? baseMovementCount
          : 0;
    const displayedActionCount = active ? actionCount : baseActionCount;

    function updateHp(value: string) {
        updateNumber(hpKey, value, (currentHp) => ({
            ...character,
            currentHp,
        }));
    }

    function clearHpDraft() {
        clearDraft(hpKey);
    }

    function renderFaceEditor(dieIndex: number, faces: readonly number[]) {
        return (
            <DiceFaceEditor dieIndex={dieIndex}>
                {faces.map((face, faceIndex) => {
                    const faceKey = `die-${dieIndex}-face-${faceIndex}`;
                    return (
                        <label key={faceKey} className="min-w-0 text-xs text-ink/70">
                            Face {faceIndex + 1}
                            <input
                                type="number"
                                min={Number.MIN_SAFE_INTEGER}
                                step={1}
                                aria-label={`Dycen ${dieIndex + 1}, face ${faceIndex + 1}`}
                                value={drafts[faceKey] ?? String(face)}
                                onChange={(event) =>
                                    updateNumber(
                                        faceKey,
                                        event.currentTarget.value,
                                        (value) => ({
                                            ...character,
                                            dycen: character.dycen.map((currentDie, currentDieIndex) =>
                                                currentDieIndex !== dieIndex
                                                    ? currentDie
                                                    : {
                                                          ...currentDie,
                                                          faces: currentDie.faces.map(
                                                              (currentFace, currentFaceIndex) =>
                                                                  currentFaceIndex === faceIndex
                                                                      ? value
                                                                      : currentFace,
                                                          ),
                                                      },
                                            ),
                                        }),
                                        Number.MIN_SAFE_INTEGER,
                                    )
                                }
                                onBlur={() => clearDraft(faceKey)}
                                className="mt-1 w-full min-w-0 rounded-md border border-sky-dark/30 bg-paper px-1 py-1 text-center text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                            />
                        </label>
                    );
                })}
            </DiceFaceEditor>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
            <div className="min-w-0">
                {characterDetails}
                <div className="mt-5 grid">
                    <motion.section
                        layout
                        initial={false}
                        animate={modeAnimation(active)}
                        transition={modeTransition}
                        aria-hidden={!active}
                        inert={!active}
                        className={`col-start-1 row-start-1 grid w-full max-w-80 grid-cols-1 content-start gap-3 ${active ? "" : "pointer-events-none"}`}
                        aria-label="Combat HP and MV trackers"
                    >
                        <motion.article
                            layout
                            transition={layoutTransition}
                            className="flex items-center gap-3 rounded-xl border border-amber-500/40 bg-paper bg-linear-to-b from-amber-500/5 to-amber-500/5 px-4 py-3"
                        >
                            <label
                                htmlFor={`${hpKey}-combat`}
                                className="shrink-0 text-sm font-bold uppercase tracking-wider text-amber-700 in-data-[theme=dark]:text-amber-300"
                            >
                                HP
                            </label>
                            <input
                                id={`${hpKey}-combat`}
                                type="number"
                                min={0}
                                step={1}
                                value={hpValue}
                                onChange={(event) => updateHp(event.currentTarget.value)}
                                onBlur={clearHpDraft}
                                className="min-w-0 flex-1 rounded-md border border-amber-500/40 bg-transparent px-2 py-1 text-center font-serif text-4xl font-bold leading-none text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                            />
                            <span
                                className="shrink-0 font-serif text-xl font-bold text-ink/70"
                                aria-label={`Maximum HP: ${maxHp}`}
                            >
                                / {maxHp}
                            </span>
                        </motion.article>

                        <motion.article
                            layout
                            transition={layoutTransition}
                            className="flex items-center gap-3 rounded-xl border border-amber-500/40 bg-paper bg-linear-to-b from-amber-500/5 to-amber-500/5 px-4 py-3"
                        >
                            <span className="shrink-0 text-sm font-bold uppercase tracking-wider text-amber-700 in-data-[theme=dark]:text-amber-300">
                                MV
                            </span>
                            <div
                                className="flex min-w-0 flex-1 flex-wrap items-center gap-1"
                                role="group"
                                aria-label="Movement tracker"
                            >
                                <motion.button
                                    layout
                                    transition={layoutTransition}
                                    type="button"
                                    aria-label="Remove one movement wing"
                                    disabled={movementCount === 0}
                                    onClick={() => {
                                        const nextCount = Math.max(0, movementCount - 1);
                                        onMovementChange(
                                            nextCount,
                                            Math.min(remainingMovement, nextCount),
                                        );
                                    }}
                                    className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-amber-500/30 font-bold text-amber-700 transition-all hover:scale-105 hover:bg-amber-500/20 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                                >
                                    <span aria-hidden="true">-</span>
                                </motion.button>
                                <AnimatePresence initial={false}>
                                    {Array.from({ length: mvWingCount }, (_, index) => {
                                        const isAvailable = index < remainingMovement;
                                        return (
                                            <motion.button
                                                key={index}
                                                layout
                                                initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.8 }}
                                                transition={layoutTransition}
                                                type="button"
                                                aria-label={`Movement ${index + 1}: ${isAvailable ? "available" : "used"}`}
                                                aria-pressed={isAvailable}
                                                onClick={() =>
                                                    onMovementChange(
                                                        movementCount,
                                                        isAvailable ? index : index + 1,
                                                    )
                                                }
                                                className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md transition-all hover:scale-105 hover:bg-amber-500/20 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                                            >
                                                <Image
                                                    src="/icons/icon.svg"
                                                    alt=""
                                                    aria-hidden="true"
                                                    width={24}
                                                    height={24}
                                                    className={`size-6 transition-opacity ${
                                                        isAvailable ? "opacity-100" : "opacity-30"
                                                    }`}
                                                />
                                            </motion.button>
                                        );
                                    })}
                                </AnimatePresence>
                                <motion.button
                                    layout
                                    transition={layoutTransition}
                                    type="button"
                                    aria-label="Add one movement wing"
                                    onClick={() =>
                                        onMovementChange(movementCount + 1, remainingMovement + 1)
                                    }
                                    className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-amber-500/30 font-bold text-amber-700 transition-all hover:scale-105 hover:bg-amber-500/20 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                                >
                                    <span aria-hidden="true">+</span>
                                </motion.button>
                            </div>
                        </motion.article>
                    </motion.section>
                    <motion.div
                        initial={false}
                        animate={modeAnimation(!active)}
                        transition={modeTransition}
                        aria-hidden={active}
                        inert={active}
                        className={`col-start-1 row-start-1 w-full max-w-80 ${active ? "pointer-events-none" : ""}`}
                    >
                        <JobClassStats
                            hp={hp}
                            mv={baseMv}
                            roleplayTraitDescription={roleplayTraitDescription}
                            display="vitals"
                            mvLabel="Base MV"
                            hpEditor={{
                                id: `${hpKey}-normal`,
                                value: hpValue,
                                maxHp,
                                onChange: updateHp,
                                onBlur: clearHpDraft,
                            }}
                        />
                    </motion.div>
                </div>
            </div>

            <motion.section
                layout
                transition={layoutTransition}
                className="flex min-w-0 flex-col items-center text-center lg:self-center"
                aria-labelledby="dycen-title"
            >
                <div className="relative mb-3">
                    <h2 id="dycen-title" className="font-serif text-2xl font-bold text-ink">
                        Dycen
                    </h2>
                    <button
                        type="button"
                        aria-label="Edit Dycen"
                        aria-pressed={isEditingDycen}
                        title={isEditingDycen ? "Finish editing Dycen" : "Edit Dycen"}
                        onClick={() => setIsEditingDycen((editing) => !editing)}
                        className="absolute top-1/2 left-[calc(100%+0.5rem)] flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md border border-sky-dark/30 text-sky-dark hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                    >
                        {isEditingDycen ? <FiCheck aria-hidden="true" /> : <FiEdit2 aria-hidden="true" />}
                    </button>
                </div>
                {isEditingDycen && (
                    <div className="mb-3 flex max-w-full flex-col items-center gap-2">
                        <div className="flex max-w-full items-center justify-center gap-2">
                            <select
                                aria-label="Dycen to add"
                                value={selectedLootRoll}
                                onChange={(event) => {
                                    const selection = event.currentTarget.value;
                                    if (selection !== "" && !dycenData.some((entry) => String(entry.roll) === selection)) {
                                        throw new Error("Invalid Dycen loot selection.");
                                    }
                                    setSelectedLootRoll(selection);
                                }}
                                className="w-40 min-w-0 rounded-md border border-sky-dark/30 bg-paper px-2 py-1 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                            >
                                <option value="">Select Dycen</option>
                                {lootShapes.map((shape) => (
                                    <optgroup key={shape} label={`d${shape}`}>
                                        {dycenData.filter((entry) => entry.numberOfFaces === shape).map((entry) => (
                                            <option key={entry.roll} value={entry.roll}>
                                                {`#${entry.roll}: ${entry.faces.join(", ")}`}
                                            </option>
                                        ))}
                                    </optgroup>
                                ))}
                            </select>
                            <button
                                type="button"
                                disabled={!selectedDycen}
                                onClick={() => {
                                    if (!selectedDycen) throw new Error("Select a Dycen before adding it.");
                                    const saved = onCharacterChange({
                                        ...character,
                                        dycen: [
                                            ...character.dycen,
                                            {
                                                numberOfFaces: selectedDycen.numberOfFaces,
                                                faces: [...selectedDycen.faces],
                                            },
                                        ],
                                    });
                                    if (saved) {
                                        const key = nextDieKey.current++;
                                        setDieKeys((current) => [...current, key]);
                                    }
                                }}
                                className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-sky-dark/30 px-2 py-1 text-sm font-semibold text-sky-dark hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <FiPlus aria-hidden="true" />
                                Add Dycen
                            </button>
                        </div>
                        {selectedDycen && (
                            <p className="max-w-64 text-xs text-ink/70">
                                {`${selectedDycen.name}: ${selectedDycen.faces.join(", ")}`}
                            </p>
                        )}
                    </div>
                )}
                        <motion.section
                            initial={false}
                            animate={{
                                ...modeAnimation(active),
                                height: active ? "auto" : 0,
                                marginBottom: active ? 16 : 0,
                            }}
                            transition={modeTransition}
                            aria-hidden={!active}
                            inert={!active}
                            className={`flex flex-col items-center overflow-hidden ${active ? "" : "pointer-events-none"}`}
                            aria-label="Actions tracker"
                        >
                            <h3 className="mb-2 text-sm font-bold uppercase tracking-wider text-amber-700 in-data-[theme=dark]:text-amber-300">
                                Actions
                            </h3>
                            <div
                                className="flex flex-wrap items-center justify-center gap-1"
                                role="group"
                                aria-label="Actions"
                            >
                                <motion.button
                                    layout
                                    transition={layoutTransition}
                                    type="button"
                                    aria-label="Remove one action"
                                    disabled={actionCount === 0}
                                    onClick={() => {
                                        const nextCount = Math.max(0, actionCount - 1);
                                        onActionsChange(
                                            nextCount,
                                            Math.min(remainingActions, nextCount),
                                        );
                                    }}
                                    className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-amber-500/30 font-bold text-amber-700 transition-all hover:scale-105 hover:bg-amber-500/20 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                                >
                                    <span aria-hidden="true">-</span>
                                </motion.button>
                                <AnimatePresence initial={false}>
                                    {Array.from(
                                        { length: Math.max(0, displayedActionCount) },
                                        (_, index) => {
                                            const isAvailable = index < remainingActions;
                                            return (
                                                <motion.button
                                                    key={index}
                                                    layout
                                                    initial={
                                                        reduceMotion
                                                            ? false
                                                            : { opacity: 0, scale: 0.8 }
                                                    }
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={
                                                        reduceMotion
                                                            ? undefined
                                                            : { opacity: 0, scale: 0.8 }
                                                    }
                                                    transition={layoutTransition}
                                                    type="button"
                                                    aria-label={`Action ${index + 1}: ${isAvailable ? "available" : "used"}`}
                                                    aria-pressed={isAvailable}
                                                    onClick={() =>
                                                        onActionsChange(
                                                            actionCount,
                                                            isAvailable ? index : index + 1,
                                                        )
                                                    }
                                                    className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md transition-all hover:scale-105 hover:bg-amber-500/20 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                                                >
                                                    <FaDiceD6
                                                        className={`size-6 transition-opacity ${
                                                            isAvailable
                                                                ? "text-amber-700 opacity-100 dark:text-amber-300"
                                                                : "text-amber-700 opacity-30 dark:text-amber-300"
                                                        }`}
                                                        aria-hidden="true"
                                                    />
                                                </motion.button>
                                            );
                                        },
                                    )}
                                </AnimatePresence>
                                <motion.button
                                    layout
                                    transition={layoutTransition}
                                    type="button"
                                    aria-label="Add one action"
                                    onClick={() =>
                                        onActionsChange(actionCount + 1, remainingActions + 1)
                                    }
                                    className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-amber-500/30 font-bold text-amber-700 transition-all hover:scale-105 hover:bg-amber-500/20 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                                >
                                    <span aria-hidden="true">+</span>
                                </motion.button>
                            </div>
                        </motion.section>
                <motion.ul
                    layout
                    transition={layoutTransition}
                    className="flex flex-wrap justify-center gap-2"
                >
                    {character.dycen.map((die, dieIndex) => (
                        <motion.li
                            key={dieKeys[dieIndex]}
                            layout
                            transition={layoutTransition}
                        >
                            <CharacterDieRoller
                                shape={die.numberOfFaces}
                                faces={die.faces}
                                editor={isEditingDycen ? renderFaceEditor(dieIndex, die.faces) : null}
                                dieIndex={dieIndex}
                                onRemove={() => removeDie(dieIndex)}
                                isEditing={isEditingDycen}
                            />
                        </motion.li>
                    ))}
                </motion.ul>
            </motion.section>
        </div>
    );
}
