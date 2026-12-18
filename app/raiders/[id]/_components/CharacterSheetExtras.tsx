"use client";

import { useRef, useState } from "react";
import { isValidElement, type ReactNode } from "react";
import { FiCheck, FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";
import PolyhedralRoller from "@/components/dice/PolyhedralRoller";
import ClassArtCard from "@/components/ui/ClassArtCard";
import ClassArtUpgradeToggle from "@/components/ui/ClassArtUpgradeToggle";
import Tooltip from "@/components/ui/Tooltip";
import RulebookTokenText from "@/components/ui/RulebookTokenText";
import { Dycen, MV, Star } from "@/mdx-components";
import { itemData } from "@/app/rulebook/resources/tables/items/itemData";
import { passiveData } from "@/app/rulebook/resources/tables/passives/passiveData";
import type { LootTableEntry } from "@/app/rulebook/resources/tables/lootTableTypes";
import type { CharacterSheetEntry, SavedCharacter } from "@/util/characters";
import type { JobClassData } from "@/util/job-classes/types";
import { resolveClassUpgrade } from "@/util/job-classes/upgrades";
import { enhancedPassives } from "@/util/rulebook/enhancedPassives";

type EntryCategory = "items" | "passives";

type CharacterSheetExtrasProps = {
    character: SavedCharacter;
    classData: JobClassData;
    onCharacterChange: (character: SavedCharacter) => boolean;
};

const ENTRY_TYPES = [
    { key: "items", label: "Item", heading: "Items" },
    { key: "passives", label: "Passive", heading: "Passives" },
] as const satisfies readonly {
    key: EntryCategory;
    label: string;
    heading: string;
}[];

function createEntry(): CharacterSheetEntry {
    return {
        id: crypto.randomUUID(),
        name: "",
        description: "",
    };
}

function nodeToText(node: ReactNode): string {
    if (typeof node === "string" || typeof node === "number") return String(node);
    if (Array.isArray(node)) return node.map(nodeToText).join("");
    if (!isValidElement<{ children?: ReactNode }>(node)) return "";
    if (node.props.children !== undefined) return nodeToText(node.props.children);

    if (node.type === Dycen) return "Dycen";
    if (node.type === MV) return "MV";
    if (node.type === Star) return "Star";
    return "";
}

export default function CharacterSheetExtras({
    character,
    classData,
    onCharacterChange,
}: CharacterSheetExtrasProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [dieResults, setDieResults] = useState<[number | null, number | null]>([null, null]);
    const [selectedRolledUpgrade, setSelectedRolledUpgrade] = useState("");
    const [selectedManualUpgrade, setSelectedManualUpgrade] = useState("");
    const [featureCategory, setFeatureCategory] = useState<EntryCategory>("items");
    const [selectedFeatureRoll, setSelectedFeatureRoll] = useState("");
    const [editingFeatures, setEditingFeatures] = useState<string[]>([]);
    const upgradeDialogRef = useRef<HTMLDialogElement>(null);
    const featureDialogRef = useRef<HTMLDialogElement>(null);
    const upgrades = classData.classUpgrades ?? [];
    const availableUpgrades = upgrades.filter(
        ({ roll }) => !character.upgrades.includes(roll),
    );
    const firstDieResult = dieResults[0];
    const secondDieResult = dieResults[1];
    const rolledChoices: number[] =
        firstDieResult !== null &&
        secondDieResult !== null &&
        firstDieResult !== secondDieResult &&
        availableUpgrades.some((upgrade) => upgrade.roll === firstDieResult) &&
        availableUpgrades.some((upgrade) => upgrade.roll === secondDieResult)
            ? [firstDieResult, secondDieResult]
            : [];
    const selectedUpgradeRoll = Number(selectedRolledUpgrade || selectedManualUpgrade);
    const selectedUpgrade = upgrades.find(({ roll }) => roll === selectedUpgradeRoll);
    const selectedArt = selectedUpgrade
        ? resolveClassUpgrade(classData.classArts, selectedUpgrade)
        : null;
    const selectedBaseArt =
        selectedUpgrade && "baseArtType" in selectedUpgrade
            ? classData.classArts.find(
                  (art) => art.artType === selectedUpgrade.baseArtType,
              )
            : null;
    const featureEntries: readonly LootTableEntry[] =
        featureCategory === "items" ? itemData : passiveData;
    const selectedFeature = featureEntries.find(
        ({ roll }) => roll === Number(selectedFeatureRoll),
    );

    function openUpgradeDialog() {
        setDieResults([null, null]);
        setSelectedRolledUpgrade("");
        setSelectedManualUpgrade("");
        setMenuOpen(false);
        upgradeDialogRef.current?.showModal();
    }

    function addUpgrade(roll: number) {
        if (
            character.upgrades.includes(roll) ||
            !upgrades.some((upgrade) => upgrade.roll === roll)
        ) {
            return;
        }
        if (
            onCharacterChange({
                ...character,
                upgrades: [...character.upgrades, roll].sort((a, b) => a - b),
            })
        ) {
            upgradeDialogRef.current?.close();
        }
    }

    function getUpgradeName(roll: number) {
        const upgrade = upgrades.find((entry) => entry.roll === roll);
        return upgrade ? resolveClassUpgrade(classData.classArts, upgrade).name : `Roll ${roll}`;
    }

    function openFeatureDialog(category: EntryCategory) {
        setFeatureCategory(category);
        setSelectedFeatureRoll("");
        setMenuOpen(false);
        featureDialogRef.current?.showModal();
    }

    function addSelectedFeature() {
        if (!selectedFeature) return;
        const saved = onCharacterChange({
            ...character,
            [featureCategory]: [
                ...character[featureCategory],
                {
                    ...createEntry(),
                    name: selectedFeature.name,
                    description: nodeToText(selectedFeature.upgrade).replace(
                        /\[[^\]]*\]/g,
                        "",
                    ),
                    ...(featureCategory === "items"
                        ? {
                              cost: nodeToText(selectedFeature.cost) || "Free",
                              uses: nodeToText(selectedFeature.uses) || "∞",
                          }
                        : {}),
                    ...(featureCategory === "passives" ? { enhanced: false } : {}),
                },
            ],
        });
        if (saved) featureDialogRef.current?.close();
    }

    function updateEntry(
        category: EntryCategory,
        id: string,
        field: "name" | "description" | "cost" | "uses",
        value: string,
    ) {
        onCharacterChange({
            ...character,
            [category]: character[category].map((entry) =>
                entry.id === id ? { ...entry, [field]: value } : entry,
            ),
        });
    }

    function removeEntry(category: EntryCategory, id: string) {
        onCharacterChange({
            ...character,
            [category]: character[category].filter((entry) => entry.id !== id),
        });
        setEditingFeatures((current) => current.filter((entryId) => entryId !== id));
    }

    function toggleEnhanced(entry: CharacterSheetEntry) {
        onCharacterChange({
            ...character,
            passives: character.passives.map((passive) =>
                passive.id === entry.id
                    ? { ...passive, enhanced: !passive.enhanced }
                    : passive,
            ),
        });
    }

    function useItem(entry: CharacterSheetEntry) {
        const uses = Number(entry.uses);
        if (!Number.isSafeInteger(uses) || uses <= 0) return;

        onCharacterChange({
            ...character,
            items: character.items.map((item) =>
                item.id === entry.id ? { ...item, uses: String(uses - 1) } : item,
            ),
        });
    }

    return (
        <>
            <dialog
                ref={upgradeDialogRef}
                onClick={(event) => {
                    if (event.target === event.currentTarget) {
                        upgradeDialogRef.current?.close();
                    }
                }}
                className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-xl border border-sky-dark/25 bg-paper p-0 text-ink shadow-2xl backdrop:bg-ink/35 backdrop:backdrop-blur-sm"
            >
                <div className="p-5 sm:p-8">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <p className="text-sm font-bold uppercase tracking-widest text-sky-dark">
                                {classData.name}
                            </p>
                            <h2 className="font-serif text-3xl font-bold text-ink">
                                Add a class upgrade
                            </h2>
                        </div>
                        <button
                            type="button"
                            onClick={() => upgradeDialogRef.current?.close()}
                            className="cursor-pointer rounded-md px-3 py-2 font-semibold text-ink/70 hover:bg-sky-dark/10"
                        >
                            Close
                        </button>
                    </div>

                    {availableUpgrades.length === 0 ? (
                        <p className="mt-6 text-ink/70">
                            This character already has every available class upgrade.
                        </p>
                    ) : (
                        <>
                            <div className="mt-6">
                                <h3 className="font-serif text-xl font-bold text-ink">Roll 2d6</h3>
                                <p className="mt-1 text-sm text-ink/70">
                                    Roll both dice. Reroll duplicates or upgrades already owned.
                                </p>
                                <div className="mt-4 flex items-center gap-8">
                                    {[0, 1].map((dieIndex) => (
                                        <div key={dieIndex} className="text-center">
                                            <PolyhedralRoller
                                                shape={6}
                                                onRoll={(result) => {
                                                    setDieResults((current) => {
                                                        const next: [number | null, number | null] = [
                                                            ...current,
                                                        ];
                                                        next[dieIndex] = result;
                                                        return next;
                                                    });
                                                    setSelectedRolledUpgrade("");
                                                    setSelectedManualUpgrade("");
                                                }}
                                                ariaLabel={`Roll upgrade die ${dieIndex + 1}`}
                                                large
                                            />
                                            <p className="mt-2 font-bold text-ink" role="status">
                                                {dieResults[dieIndex] ?? "-"}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {rolledChoices.length === 2 && (
                                <label className="mt-6 block font-semibold text-ink">
                                    Choose an upgrade
                                    <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                                        <select
                                            value={selectedRolledUpgrade}
                                            onChange={(event) => {
                                                setSelectedRolledUpgrade(event.currentTarget.value);
                                                setSelectedManualUpgrade("");
                                            }}
                                            className="min-w-0 flex-1 rounded-lg border border-sky-dark/30 bg-paper px-3 py-2 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                                        >
                                            <option value="">Choose an upgrade</option>
                                            {rolledChoices.map((roll) => (
                                                <option key={roll} value={roll}>
                                                    Roll {roll}: {getUpgradeName(roll)}
                                                </option>
                                            ))}
                                        </select>
                                        <button
                                            type="button"
                                            disabled={!selectedRolledUpgrade}
                                            onClick={() => addUpgrade(Number(selectedRolledUpgrade))}
                                            className="cursor-pointer rounded-lg bg-sky-dark px-4 py-2 font-bold text-white hover:bg-sky disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            Apply upgrade
                                        </button>
                                    </div>
                                </label>
                            )}
                            {dieResults.every((roll) => roll !== null) &&
                                rolledChoices.length !== 2 && (
                                    <p role="status" className="mt-3 text-sm text-amber-700 in-data-[theme=dark]:text-amber-300">
                                        The rolls duplicated or matched an owned upgrade. Reroll
                                        one or both dice.
                                    </p>
                                )}

                            <h3 className="mt-8 font-serif text-xl font-bold text-ink">
                                Choose manually
                            </h3>
                            <label className="mt-3 block font-semibold text-ink">
                                Choose an upgrade
                                <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                                    <select
                                        value={selectedManualUpgrade}
                                        onChange={(event) => {
                                            setSelectedManualUpgrade(event.currentTarget.value);
                                            setSelectedRolledUpgrade("");
                                        }}
                                        className="min-w-0 flex-1 rounded-lg border border-sky-dark/30 bg-paper px-3 py-2 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                                    >
                                        <option value="">Choose an upgrade</option>
                                        {availableUpgrades.map((upgrade) => {
                                            const art = resolveClassUpgrade(
                                                classData.classArts,
                                                upgrade,
                                            );
                                            return (
                                                <option key={upgrade.roll} value={upgrade.roll}>
                                                    Roll {upgrade.roll}: {art.artType} - {art.name}
                                                </option>
                                            );
                                        })}
                                    </select>
                                    <button
                                        type="button"
                                        disabled={!selectedManualUpgrade}
                                        onClick={() => addUpgrade(Number(selectedManualUpgrade))}
                                        className="cursor-pointer rounded-lg bg-sky-dark px-4 py-2 font-bold text-white hover:bg-sky disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        Apply upgrade
                                    </button>
                                </div>
                            </label>

                            {selectedArt && (
                                <div className="mt-8">
                                    <h3 className="mb-3 font-serif text-xl font-bold text-ink">
                                        Upgrade preview
                                    </h3>
                                    {selectedBaseArt ? (
                                        <ClassArtUpgradeToggle
                                            baseArt={selectedBaseArt}
                                            upgradedArt={selectedArt}
                                        />
                                    ) : (
                                        <ClassArtCard
                                            {...selectedArt}
                                            id={`upgrade-preview-${selectedUpgradeRoll}`}
                                            upgraded
                                        >
                                            {selectedArt.content}
                                        </ClassArtCard>
                                    )}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </dialog>

            <dialog
                ref={featureDialogRef}
                onClick={(event) => {
                    if (event.target === event.currentTarget) {
                        featureDialogRef.current?.close();
                    }
                }}
                className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-xl border border-sky-dark/25 bg-paper p-0 text-ink shadow-2xl backdrop:bg-ink/35 backdrop:backdrop-blur-sm"
            >
                <div className="p-5 sm:p-8">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <p className="text-sm font-bold uppercase tracking-widest text-sky-dark">
                                Rulebook
                            </p>
                            <h2 className="font-serif text-3xl font-bold text-ink">
                                Add {featureCategory === "items" ? "an item" : "a passive"}
                            </h2>
                        </div>
                        <button
                            type="button"
                            onClick={() => featureDialogRef.current?.close()}
                            className="cursor-pointer rounded-md px-3 py-2 font-semibold text-ink/70 hover:bg-sky-dark/10"
                        >
                            Close
                        </button>
                    </div>

                    <label className="mt-6 block font-semibold text-ink">
                        Choose a {featureCategory === "items" ? "item" : "passive"}
                        <select
                            value={selectedFeatureRoll}
                            onChange={(event) => setSelectedFeatureRoll(event.currentTarget.value)}
                            className="mt-2 w-full rounded-lg border border-sky-dark/30 bg-paper px-3 py-2 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                        >
                            <option value="">
                                Choose {featureCategory === "items" ? "an item" : "a passive"}
                            </option>
                            {featureEntries.map(({ roll, name }) => (
                                <option key={roll} value={roll}>
                                    {roll}. {name}
                                </option>
                            ))}
                        </select>
                    </label>

                    {selectedFeature && (
                        <article className="mt-6 rounded-xl border border-sky-dark/25 bg-sky-dark/5 p-5">
                            <h3 className="font-serif text-xl font-bold text-ink">
                                {selectedFeature.name}
                            </h3>
                            {featureCategory === "items" && (
                                <p className="mt-2 text-sm font-semibold text-sky-dark">
                                    Cost: {selectedFeature.cost ?? "Free"} · Uses:{" "}
                                    {selectedFeature.uses ?? "∞"}
                                </p>
                            )}
                            <div className="mt-3 text-ink/80">{selectedFeature.upgrade}</div>
                        </article>
                    )}

                    <div className="mt-6 flex justify-end">
                        <button
                            type="button"
                            disabled={!selectedFeature}
                            onClick={addSelectedFeature}
                            className="cursor-pointer rounded-lg bg-sky-dark px-4 py-2 font-bold text-white hover:bg-sky disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Add {featureCategory === "items" ? "item" : "passive"}
                        </button>
                    </div>
                </div>
            </dialog>

            {(character.items.length > 0 || character.passives.length > 0) && (
                <section aria-labelledby="features-title" className="my-8">
                    <h2
                        id="features-title"
                        className="mb-3 font-serif text-2xl font-bold text-ink"
                    >
                        Features
                    </h2>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {ENTRY_TYPES.flatMap(({ key, label }) =>
                            character[key].map((entry) => (
                                <article
                                    key={`${key}-${entry.id}`}
                                    className="relative rounded-xl border border-sky-dark/25 bg-sky-dark/5 p-5"
                                >
                                    <p className="mb-2 pr-20 text-sm font-bold uppercase tracking-widest text-sky-dark">
                                        {label}
                                    </p>
                                    <div className="absolute top-3 right-3 flex gap-1">
                                        <button
                                            type="button"
                                            aria-label={`${editingFeatures.includes(entry.id) ? "Stop editing" : "Edit"} ${entry.name || label}`}
                                            onClick={() =>
                                                setEditingFeatures((current) =>
                                                    current.includes(entry.id)
                                                        ? current.filter((id) => id !== entry.id)
                                                        : [...current, entry.id],
                                                )
                                            }
                                            className="flex size-8 cursor-pointer items-center justify-center rounded-md text-ink/60 hover:bg-sky-dark/10 hover:text-sky-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                                        >
                                            {editingFeatures.includes(entry.id)
                                                ? <FiCheck aria-hidden="true" />
                                                : <FiEdit2 aria-hidden="true" />}
                                        </button>
                                        {key === "passives" &&
                                            enhancedPassives[entry.name] && (
                                                <Tooltip
                                                    content={
                                                        entry.enhanced
                                                            ? "Show base"
                                                            : "Show enhanced"
                                                    }
                                                >
                                                    <button
                                                        type="button"
                                                        aria-label={
                                                            entry.enhanced
                                                                ? `Show base ${entry.name}`
                                                                : `Show enhanced ${entry.name}`
                                                        }
                                                        aria-pressed={Boolean(entry.enhanced)}
                                                        onClick={() => toggleEnhanced(entry)}
                                                        className={`flex size-8 cursor-pointer items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark ${
                                                            entry.enhanced
                                                                ? "bg-sky-dark text-white"
                                                                : "text-ink/60 hover:bg-sky-dark/10 hover:text-sky-dark"
                                                        }`}
                                                    >
                                                        <HiSparkles aria-hidden="true" />
                                                    </button>
                                                </Tooltip>
                                            )}
                                        <button
                                            type="button"
                                            aria-label={`Remove ${entry.name || label}`}
                                            onClick={() => removeEntry(key, entry.id)}
                                            className="flex size-8 cursor-pointer items-center justify-center rounded-md text-ink/60 hover:bg-red-500/10 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                                        >
                                            <FiTrash2 aria-hidden="true" />
                                        </button>
                                    </div>

                                    {editingFeatures.includes(entry.id) ? (
                                        <>
                                            <label className="block text-sm font-semibold text-ink">
                                                {label} name
                                                <input
                                                    type="text"
                                                    value={entry.name}
                                                    placeholder={`${label} name`}
                                                    onChange={(event) =>
                                                        updateEntry(
                                                            key,
                                                            entry.id,
                                                            "name",
                                                            event.currentTarget.value,
                                                        )
                                                    }
                                                    className="mt-2 w-full rounded-md border border-sky-dark/30 bg-paper px-3 py-2 font-normal text-ink placeholder:text-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                                                />
                                            </label>
                                            <label className="mt-4 block text-sm font-semibold text-ink">
                                                Description
                                                <textarea
                                                    value={entry.description}
                                                    rows={4}
                                                    placeholder={`${label} description`}
                                                    onChange={(event) =>
                                                        updateEntry(
                                                            key,
                                                            entry.id,
                                                            "description",
                                                            event.currentTarget.value,
                                                        )
                                                    }
                                                    className="mt-2 w-full resize-y rounded-md border border-sky-dark/30 bg-paper px-3 py-2 font-normal text-ink placeholder:text-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                                                />
                                            </label>
                                            {key === "items" && (
                                                <div className="mt-4 grid grid-cols-2 gap-3">
                                                    <label className="text-sm font-semibold text-ink">
                                                        Cost
                                                        <input
                                                            type="text"
                                                            value={entry.cost ?? ""}
                                                            placeholder="Free, Dycen, Star"
                                                            onChange={(event) =>
                                                                updateEntry(
                                                                    key,
                                                                    entry.id,
                                                                    "cost",
                                                                    event.currentTarget.value,
                                                                )
                                                            }
                                                            className="mt-2 w-full rounded-md border border-sky-dark/30 bg-paper px-3 py-2 font-normal text-ink placeholder:text-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                                                        />
                                                    </label>
                                                    <label className="text-sm font-semibold text-ink">
                                                        Uses
                                                        <input
                                                            type="text"
                                                            value={entry.uses ?? ""}
                                                            placeholder="1 or ∞"
                                                            onChange={(event) =>
                                                                updateEntry(
                                                                    key,
                                                                    entry.id,
                                                                    "uses",
                                                                    event.currentTarget.value,
                                                                )
                                                            }
                                                            className="mt-2 w-full rounded-md border border-sky-dark/30 bg-paper px-3 py-2 font-normal text-ink placeholder:text-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                                                        />
                                                    </label>
                                                </div>
                                            )}
                                        </>
                                    ) : (
                                        <>
                                            <h3 className="font-serif text-xl font-bold text-ink">
                                                {entry.name || `Untitled ${label}`}
                                                {key === "passives" && entry.enhanced
                                                    ? " (Enhanced)"
                                                    : ""}
                                            </h3>
                                            {key === "items" && (
                                                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                                                    <p className="text-sm font-semibold text-sky-dark">
                                                        Cost:{" "}
                                                        <RulebookTokenText text={entry.cost ?? "Free"} /> ·
                                                        Uses: <RulebookTokenText text={entry.uses ?? "∞"} />
                                                    </p>
                                                    {Number.isSafeInteger(Number(entry.uses)) &&
                                                        Number(entry.uses) > 0 && (
                                                            <button
                                                                type="button"
                                                                onClick={() => useItem(entry)}
                                                                aria-label={`Use ${entry.name || "item"}`}
                                                                className="cursor-pointer rounded-md border border-sky-dark/30 px-2.5 py-1 text-xs font-semibold text-sky-dark hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                                                            >
                                                                Use
                                                            </button>
                                                        )}
                                                </div>
                                            )}
                                            <p className="mt-3 whitespace-pre-wrap text-ink/80">
                                                <RulebookTokenText
                                                    text={
                                                        key === "passives" && entry.enhanced
                                                            ? enhancedPassives[entry.name] ??
                                                              entry.description
                                                            : (entry.description
                                                                  ? entry.description.replace(
                                                                        /\[[^\]]*\]/g,
                                                                        "",
                                                                    )
                                                                  : `No ${label.toLowerCase()} description.`)
                                                    }
                                                />
                                            </p>
                                        </>
                                    )}
                                </article>
                            )),
                        )}
                    </div>
                </section>
            )}

            <div className="fixed right-6 bottom-6 z-50">
                {menuOpen && (
                    <div
                        aria-label="Add to character sheet"
                        className="mb-3 grid w-52 gap-1 rounded-xl border border-sky-dark/25 bg-paper p-2 shadow-xl"
                    >
                        <button
                            type="button"
                            onClick={openUpgradeDialog}
                            className="cursor-pointer rounded-lg px-3 py-2 text-left font-semibold text-ink hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                        >
                            Add Upgrade
                        </button>
                        {ENTRY_TYPES.map(({ key, label }) => (
                            <button
                                key={key}
                                type="button"
                                onClick={() => openFeatureDialog(key)}
                                className="cursor-pointer rounded-lg px-3 py-2 text-left font-semibold text-ink hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                            >
                                Add {label}
                            </button>
                        ))}
                    </div>
                )}
                <button
                    type="button"
                    aria-label="Add to character sheet"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((open) => !open)}
                    className="ml-auto flex size-14 items-center justify-center rounded-full bg-sky-dark text-white shadow-lg transition-colors hover:bg-sky focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-dark cursor-pointer"
                >
                    <FiPlus
                        className={`size-7 transition-transform ${menuOpen ? "rotate-45" : ""}`}
                        aria-hidden="true"
                    />
                </button>
            </div>
        </>
    );
}
