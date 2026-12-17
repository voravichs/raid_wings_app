import type { DycenShape } from "@/util/dycen";
import type { LootTableEntry } from "../lootTableTypes";

type DycenLootEntry = LootTableEntry & {
    numberOfFaces: Exclude<DycenShape, 3>;
    faces: readonly number[];
};

const entries: readonly Omit<DycenLootEntry, "name" | "upgrade">[] = [
    { roll: 1, numberOfFaces: 4, faces: [1, 2, 4, 8] },
    { roll: 2, numberOfFaces: 4, faces: [3, 3, 4, 4] },
    { roll: 3, numberOfFaces: 4, faces: [0, 0, 7, 7] },
    { roll: 4, numberOfFaces: 4, faces: [2, 3, 4, 5] },
    { roll: 5, numberOfFaces: 4, faces: [-5, -4, -3, -2] },
    { roll: 6, numberOfFaces: 6, faces: [2, 3, 4, 5, 6, 7] },
    { roll: 7, numberOfFaces: 6, faces: [3, 4, 5, 6, 6, 6] },
    { roll: 8, numberOfFaces: 6, faces: [0, 1, 2, 3, 4, 11] },
    { roll: 9, numberOfFaces: 6, faces: [-6, -5, -4, -3, -2, -1] },
    { roll: 10, numberOfFaces: 6, faces: [2, 3, 4, 4, 4, 4] },
    { roll: 11, numberOfFaces: 8, faces: [-8, -7, -6, -5, -4, -3, -2, -1] },
    { roll: 12, numberOfFaces: 8, faces: [1, 2, 3, 4, 5, 6, 7, 8] },
    { roll: 13, numberOfFaces: 8, faces: [4, 4, 4, 4, 4, 5, 5, 6] },
    { roll: 14, numberOfFaces: 8, faces: [0, 1, 2, 3, 4, 5, 7, 14] },
    { roll: 15, numberOfFaces: 10, faces: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    { roll: 16, numberOfFaces: 10, faces: [0, 2, 2, 4, 4, 6, 6, 8, 8, 10] },
    { roll: 17, numberOfFaces: 10, faces: [-10, -9, -8, -7, -6, -5, -4, -3, -2, -1] },
    { roll: 18, numberOfFaces: 12, faces: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 16] },
    { roll: 19, numberOfFaces: 12, faces: [-1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
    { roll: 20, numberOfFaces: 20, faces: [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] },
];

export const dycenData: readonly DycenLootEntry[] = entries.map((entry) => {
    if (entry.faces.length !== entry.numberOfFaces) {
        throw new Error(`Dycen loot table entry ${entry.roll} has the wrong number of faces.`);
    }

    return {
        ...entry,
        name: `d${entry.numberOfFaces}`,
        upgrade: entry.faces.join(", "),
    };
});
