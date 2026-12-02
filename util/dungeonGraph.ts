import seedrandom from "seedrandom";

export type NodeKind =
    | "start"
    | "boss"
    | "elite"
    | "gold"
    | "item"
    | "upgrade"
    | "positiveEvent"
    | "negativeEvent"
    | "shop"
    | "lore"
    | "rest";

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
    rolls: {
        d4: {
            layerSizes: number[];
            layerSizeAttempts: number[][];
        };
        d20: number[];
    };
};

type Random = () => number;

const LAYER_COUNT = 7;

function rollDie(random: Random, sides: number): number {
    return Math.floor(random() * sides) + 1;
}

type NonBossNodeKind = Exclude<NodeKind, "start" | "elite" | "boss" | "rest">;

function getNonBossNodeKind(roll: number): NonBossNodeKind {
    if (roll <= 3) return "gold";
    if (roll <= 6) return "item";
    if (roll <= 9) return "upgrade";
    if (roll <= 12) return "positiveEvent";
    if (roll <= 15) return "negativeEvent";
    if (roll <= 18) return "shop";
    return "lore";
}

function isBossLayer(layer: number): boolean {
    return layer === 4 || layer === 6;
}

function getBossKind(roll: number): "boss" | "elite" | null {
    if (roll <= 5) return "elite";
    return "boss";
}

export function generateDungeonMap(seed?: string): DungeonMap {
    const random = seedrandom(seed);
    const layerSizes: number[] = [];
    const layerSizeAttempts: number[][] = [];
    const d20Rolls: number[] = [];
    const layers: DungeonNode[][] = [
        [{ id: "start", layer: 0, slot: 0, kind: "start" }],
        [{ id: "opening-boss", layer: 1, slot: 0, kind: "boss" }],
    ];

    layerSizes.push(1);
    layerSizeAttempts.push([]);

    for (let layer = 2; layer <= LAYER_COUNT; layer += 1) {
        if (isBossLayer(layer)) {
            layerSizes.push(1);
            layerSizeAttempts.push([]);
            continue;
        }

        const attempts: number[] = [];
        let layerSize = rollDie(random, 4);
        attempts.push(layerSize);
        while (layerSize === 1) {
            layerSize = rollDie(random, 4);
            attempts.push(layerSize);
        }

        layerSizes.push(layerSize);
        layerSizeAttempts.push(attempts);
    }

    const rollD20 = (): number => {
        const result = rollDie(random, 20);
        d20Rolls.push(result);
        return result;
    };

    let shopCount = 0;
    const rollAllowedNonBossKind = (
        layer: number,
        usedKinds: Set<NonBossNodeKind>,
    ): NonBossNodeKind => {
        let kind: NonBossNodeKind;
        do {
            kind = getNonBossNodeKind(rollD20());
        } while (
            usedKinds.has(kind) ||
            (kind === "shop" && (shopCount >= 1 || layer === 2 || layer === 3))
        );

        if (kind === "shop") shopCount += 1;
        usedKinds.add(kind);
        return kind;
    };

    for (let layer = 2; layer <= LAYER_COUNT; layer += 1) {
        const layerSize = layerSizes[layer - 1];
        const usedKinds = new Set<NonBossNodeKind>();
        const nodes = Array.from({ length: layerSize }, (_, slot): DungeonNode => {
            const kind = isBossLayer(layer)
                ? getBossKind(rollD20()) ?? rollAllowedNonBossKind(layer, usedKinds)
                : rollAllowedNonBossKind(layer, usedKinds);

            return {
                id: `layer-${layer}-node-${slot}`,
                layer,
                slot,
                kind,
            };
        });

        layers.push(nodes);
    }

    const finalRestLayer = LAYER_COUNT + 1;
    layers.push([{ id: "final-rest", layer: finalRestLayer, slot: 0, kind: "rest" }]);
    layers.push([{ id: "final", layer: finalRestLayer + 1, slot: 0, kind: "boss" }]);

    return {
        seed: seed ?? null,
        layerCount: LAYER_COUNT,
        startId: "start",
        finalId: "final",
        nodes: layers.flat(),
        rolls: {
            d4: {
                layerSizes,
                layerSizeAttempts,
            },
            d20: d20Rolls,
        },
    };
}
