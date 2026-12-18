"use client";

import { useRef, useState } from "react";
import { FiCheck, FiEdit2, FiTrash2 } from "react-icons/fi";
import DiceFaceEditor from "@/components/dice/DiceFaceEditor";
import DycenPresetSelector from "@/components/dice/DycenPresetSelector";
import PolyhedralRoller from "@/components/dice/PolyhedralRoller";
import { createNormalD6 } from "@/util/dycen";
import type { Dycen } from "@/util/dycen";

type SandboxDie = {
    id: number;
    die: Dycen;
};

function FaceInputs({
    die,
    dieIndex,
    onChange,
}: {
    die: Dycen;
    dieIndex: number;
    onChange: (faceIndex: number, value: number) => void;
}) {
    const [drafts, setDrafts] = useState<Record<number, string>>({});

    return (
        <DiceFaceEditor dieIndex={dieIndex}>
            {die.faces.map((face, faceIndex) => (
                <label key={faceIndex} className="min-w-0 text-xs text-ink/70">
                    Face {faceIndex + 1}
                    <input
                        type="number"
                        min={Number.MIN_SAFE_INTEGER}
                        step={1}
                        aria-label={`Dycen ${dieIndex + 1}, face ${faceIndex + 1}`}
                        value={drafts[faceIndex] ?? String(face)}
                        onChange={(event) => {
                            const value = event.currentTarget.value;
                            setDrafts((current) => ({ ...current, [faceIndex]: value }));
                            const numericValue = Number(value);
                            if (value.trim() !== "" && Number.isSafeInteger(numericValue)) {
                                onChange(faceIndex, numericValue);
                            }
                        }}
                        onBlur={() => setDrafts((current) => {
                            const next = { ...current };
                            delete next[faceIndex];
                            return next;
                        })}
                        className="mt-1 w-full min-w-0 rounded-md border border-sky-dark/30 bg-paper px-1 py-1 text-center text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                    />
                </label>
            ))}
        </DiceFaceEditor>
    );
}

function SandboxDieView({
    die,
    dieIndex,
    editing,
    onChange,
    onRemove,
}: {
    die: Dycen;
    dieIndex: number;
    editing: boolean;
    onChange: (faceIndex: number, value: number) => void;
    onRemove: () => void;
}) {
    const [result, setResult] = useState<number | null>(null);

    return (
        <div className="flex flex-col items-center">
            <div className={`relative flex items-center justify-center ${editing ? "px-8" : ""}`}>
                {editing && (
                    <button
                        type="button"
                        aria-label={`Remove Dycen ${dieIndex + 1} (d${die.numberOfFaces})`}
                        onClick={onRemove}
                        className="absolute top-1/2 right-[calc(50%+2.25rem)] flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md border border-sky-dark/30 text-sky-dark hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark sm:right-[calc(50%+2.5rem)]"
                    >
                        <FiTrash2 aria-hidden="true" />
                    </button>
                )}
                <PolyhedralRoller
                    shape={die.numberOfFaces}
                    faces={die.faces}
                    onRoll={setResult}
                    ariaLabel={`Roll Dycen ${dieIndex + 1} (d${die.numberOfFaces})`}
                    large={!editing}
                />
                {editing && (
                    <div className="absolute top-1/2 left-[calc(50%+2.25rem)] -translate-y-1/2 sm:left-[calc(50%+2.5rem)]">
                        <FaceInputs
                            die={die}
                            dieIndex={dieIndex}
                            onChange={(faceIndex, value) => {
                                setResult(null);
                                onChange(faceIndex, value);
                            }}
                        />
                    </div>
                )}
            </div>
            <span role="status" aria-atomic="true" className="text-sm text-ink/70">
                {result === null ? `d${die.numberOfFaces}` : `Rolled: ${result}`}
            </span>
        </div>
    );
}

export default function DycenSandbox() {
    const [dice, setDice] = useState<SandboxDie[]>(() => [{ id: 0, die: createNormalD6() }]);
    const [editing, setEditing] = useState(true);
    const [selectedRoll, setSelectedRoll] = useState("");
    const nextId = useRef(1);

    return (
        <div className="mt-6 flex flex-col items-center rounded-lg border border-sky-dark/30 p-4 text-center">
            <div className="mb-3 flex items-center gap-2">
                <span className="font-serif text-xl font-bold">Dycen</span>
                <button
                    type="button"
                    aria-label="Edit Dycen"
                    aria-pressed={editing}
                    title={editing ? "Finish editing Dycen" : "Edit Dycen"}
                    onClick={() => setEditing((current) => !current)}
                    className="flex size-8 cursor-pointer items-center justify-center rounded-md border border-sky-dark/30 text-sky-dark hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                >
                    {editing ? <FiCheck aria-hidden="true" /> : <FiEdit2 aria-hidden="true" />}
                </button>
            </div>
            {editing && (
                <DycenPresetSelector
                    selectedRoll={selectedRoll}
                    onSelectionChange={setSelectedRoll}
                    onAdd={(die) => {
                        const id = nextId.current++;
                        setDice((current) => [...current, { id, die }]);
                    }}
                />
            )}
            {dice.length === 0 ? (
                <p>Add a Dycen to start rolling.</p>
            ) : (
                <div className="flex flex-wrap justify-center gap-2">
                    {dice.map(({ id, die }, dieIndex) => (
                        <SandboxDieView
                            key={id}
                            die={die}
                            dieIndex={dieIndex}
                            editing={editing}
                            onChange={(faceIndex, value) => setDice((current) =>
                                current.map((entry) => entry.id === id
                                    ? { ...entry, die: { ...entry.die, faces: entry.die.faces.map(
                                        (face, index) => index === faceIndex ? value : face,
                                    ) } }
                                    : entry),
                            )}
                            onRemove={() => {
                                if (window.confirm(`Remove Dycen ${dieIndex + 1} (d${die.numberOfFaces}) and its face values?`)) {
                                    setDice((current) => current.filter((entry) => entry.id !== id));
                                }
                            }}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
