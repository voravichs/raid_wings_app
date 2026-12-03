import seedrandom from "seedrandom";

type EventNodeKind =
    | "loot"
    | "lore"
    | "upgrade"
    | "event"
    | "rest"
    | "shop";

export type NodeKind = "start" | "boss" | EventNodeKind;

export type DungeonNode = {
    id: string;
    layer: number;
    slot: number;
    kind: NodeKind;
};

export type DungeonMap = {
    seed: string | null;
    layerCount: number;
    startId: string;
    finalId: string;
    nodes: DungeonNode[];
};

type Random = () => number;

const LAYER_COUNT = 12;
const BOSS_LAYERS = new Set([2, 5, 8]);
const EVENT_NODE_WEIGHTS: readonly { kind: EventNodeKind; weight: number }[] = [
    { kind: "loot", weight: 1 },
    { kind: "lore", weight: 1 },
    { kind: "upgrade", weight: 2 },
    { kind: "event", weight: 1 },
    { kind: "rest", weight: 3 },
    { kind: "shop", weight: 2 },
];

function isBossLayer(layer: number): boolean {
    return BOSS_LAYERS.has(layer);
}

function generateEventKinds(random: Random): EventNodeKind[] {
    const availableEvents = [...EVENT_NODE_WEIGHTS];
    const generatedEvents: EventNodeKind[] = [];
    let remainingPoints = 4;

    while (remainingPoints > 0) {
        const eligibleEvents = availableEvents.filter(
            ({ weight }) => weight <= remainingPoints,
        );
        if (eligibleEvents.length === 0) break;

        const selected = eligibleEvents[Math.floor(random() * eligibleEvents.length)];
        generatedEvents.push(selected.kind);
        remainingPoints -= selected.weight;
        availableEvents.splice(availableEvents.indexOf(selected), 1);
    }

    return generatedEvents;
}

export function generateDungeonMap(seed?: string): DungeonMap {
    const random = seedrandom(seed);
    const layers: DungeonNode[][] = [];
    for (let layer = 1; layer <= LAYER_COUNT; layer += 1) {
        if (layer === 1) {
            layers.push([{ id: "start", layer, slot: 0, kind: "start" }]);
            continue;
        }

        if (layer === LAYER_COUNT - 1) {
            layers.push([{ id: "final-rest", layer, slot: 0, kind: "rest" }]);
            continue;
        }

        if (layer === LAYER_COUNT) {
            layers.push([{ id: "final", layer, slot: 0, kind: "boss" }]);
            continue;
        }

        if (isBossLayer(layer)) {
            layers.push([{
                id: `layer-${layer}-node-0`,
                layer,
                slot: 0,
                kind: "boss",
            }]);
            continue;
        }

        const eventKinds = generateEventKinds(random);
        layers.push(
            eventKinds.map((kind, slot): DungeonNode => ({
                id: `layer-${layer}-node-${slot}`,
                layer,
                slot,
                kind,
            })),
        );
    }

    return {
        seed: seed ?? null,
        layerCount: LAYER_COUNT,
        startId: "start",
        finalId: "final",
        nodes: layers.flat(),
    };
}
