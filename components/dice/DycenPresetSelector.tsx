"use client";

import { FiPlus } from "react-icons/fi";
import { dycenData } from "@/app/rulebook/resources/tables/dycen/dycenData";
import type { Dycen } from "@/util/dycen";

const lootShapes = Array.from(new Set(dycenData.map((entry) => entry.numberOfFaces)));

export default function DycenPresetSelector({
    selectedRoll,
    onSelectionChange,
    onAdd,
}: {
    selectedRoll: string;
    onSelectionChange: (selection: string) => void;
    onAdd: (die: Dycen) => void;
}) {
    const selected = dycenData.find((entry) => String(entry.roll) === selectedRoll);

    return (
        <div className="mb-3 flex max-w-full flex-col items-center gap-2">
            <div className="flex max-w-full items-center justify-center gap-2">
                <select
                    aria-label="Dycen to add"
                    value={selectedRoll}
                    onChange={(event) => {
                        const selection = event.currentTarget.value;
                        if (selection !== "" && !dycenData.some((entry) => String(entry.roll) === selection)) {
                            throw new Error("Invalid Dycen loot selection.");
                        }
                        onSelectionChange(selection);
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
                    disabled={!selected}
                    onClick={() => {
                        if (!selected) throw new Error("Select a Dycen before adding it.");
                        onAdd({ numberOfFaces: selected.numberOfFaces, faces: [...selected.faces] });
                    }}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-sky-dark/30 px-2 py-1 text-sm font-semibold text-sky-dark hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <FiPlus aria-hidden="true" />
                    Add Dycen
                </button>
            </div>
            {selected && (
                <p className="max-w-64 text-xs text-ink/70">
                    {`${selected.name}: ${selected.faces.join(", ")}`}
                </p>
            )}
        </div>
    );
}
