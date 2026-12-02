"use client";

import { useId, useState } from "react";
import {
    generateDungeonMap,
    type DungeonMap,
    type DungeonNode,
    type NodeKind,
} from "@/util/dungeonGraph";

const INITIAL_SEED = "raid-wings";

const NODE_STYLES: Record<NodeKind, string> = {
    start: "bg-emerald-700 border-emerald-900 text-white",
    boss: "bg-red-700 border-red-900 text-white",
    elite: "bg-rose-700 border-rose-900 text-white",
    gold: "bg-amber-400 border-amber-700 text-ink",
    item: "bg-cyan-600 border-cyan-800 text-white",
    upgrade: "bg-fuchsia-600 border-fuchsia-800 text-white",
    positiveEvent: "bg-violet-600 border-violet-800 text-white",
    negativeEvent: "bg-rose-500 border-rose-800 text-white",
    shop: "bg-indigo-700 border-indigo-700 text-white",
    lore: "bg-sky-700 border-sky-900 text-white",
    rest: "bg-sky-dark border-sky-dark text-white",
};

function getNodeLabel(node: DungeonNode, map: DungeonMap): string {
    if (node.id === map.startId) return "Start";
    if (map.finalId !== null && node.id === map.finalId) return "Final boss";
    if (node.kind === "elite") return "Elite boss";
    if (node.kind === "boss") return "Boss";
    if (node.kind === "positiveEvent") return "Event (positive)";
    if (node.kind === "negativeEvent") return "Event (negative)";
    return node.kind[0].toUpperCase() + node.kind.slice(1);
}

function getNodesByLayer(map: DungeonMap): [number, DungeonNode[]][] {
    const nodesByLayer = new Map<number, DungeonNode[]>();
    for (const node of map.nodes) {
        const layerNodes = nodesByLayer.get(node.layer) ?? [];
        layerNodes.push(node);
        nodesByLayer.set(node.layer, layerNodes);
    }

    return Array.from(nodesByLayer.entries());
}

export default function DungeonGraphVisualizer() {
    const [seed, setSeed] = useState(INITIAL_SEED);
    const [map, setMap] = useState(() => generateDungeonMap(INITIAL_SEED));
    const [error, setError] = useState("");
    const seedInputId = useId();
    const layers = getNodesByLayer(map);

    return (
        <section className="my-8 rounded-xl border border-sky-dark/25 bg-sky-dark/5 p-4 shadow-sm sm:p-6">
            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    const nextSeed = seed.trim();

                    if (!nextSeed) {
                        setError("Enter a seed to generate a dungeon map.");
                        return;
                    }

                    setMap(generateDungeonMap(nextSeed));
                    setSeed(nextSeed);
                    setError("");
                }}
                className="flex flex-col gap-3 sm:flex-row sm:items-end"
            >
                <div className="flex-1">
                    <label
                        htmlFor={seedInputId}
                        className="mb-1 block text-sm font-semibold text-ink"
                    >
                        Map seed
                    </label>
                    <input
                        id={seedInputId}
                        type="text"
                        value={seed}
                        onChange={(event) => setSeed(event.target.value)}
                        autoComplete="off"
                        className="w-full rounded-md border border-sky-dark/30 bg-paper px-3 py-2 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                    />
                </div>
                <button
                    type="submit"
                    className="rounded-md bg-sky-dark px-4 py-2 font-semibold text-white transition-colors hover:bg-sky-dark/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                >
                    Generate map
                </button>
            </form>

            {error && (
                <p role="alert" className="mt-3 text-sm text-red-700">
                    {error}
                </p>
            )}

            <div className="mt-4 overflow-hidden rounded-lg border border-sky-dark/15 bg-paper p-3 sm:p-4">
                <ol aria-label="Generated dungeon layers" className="m-0 list-none space-y-4 p-0">
                    {layers.map(([layer, nodes], index) => (
                        <li
                            key={layer}
                            className={
                                index < layers.length - 1
                                    ? "border-b border-sky-dark/25 pb-4"
                                    : undefined
                            }
                        >
                            <ul
                                aria-label={`Layer ${layer}`}
                                className="m-0 grid list-none grid-cols-2 justify-items-center gap-3 p-0 sm:flex sm:flex-wrap sm:justify-center"
                            >
                                {nodes.map((node) => {
                                    const label = getNodeLabel(node, map);

                                    return (
                                        <li
                                            key={node.id}
                                            title={`Layer ${node.layer}, node ${node.slot + 1}: ${label}`}
                                            className={`flex size-28 shrink-0 items-center justify-center rounded-full border-4 px-2 text-center text-base font-bold leading-tight sm:size-32 sm:text-lg ${NODE_STYLES[node.kind]}`}
                                        >
                                            {label}
                                        </li>
                                    );
                                })}
                            </ul>
                        </li>
                    ))}
                </ol>
            </div>

        </section>
    );
}
