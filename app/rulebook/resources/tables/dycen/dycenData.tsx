import { Dycen } from "@/mdx-components";
import type { LootTableEntry } from "../lootTableTypes";

export const dycenData: readonly LootTableEntry[] = [
    { roll: 1, name: "d4", upgrade: <>1, 2, 4, 8</> },
    { roll: 2, name: "d4", upgrade: <>3, 3, 4, 4</> },
    { roll: 3, name: "d4", upgrade: <>0, 0, 7, 7</> },
    { roll: 4, name: "d4", upgrade: <>2, 3, 4, 5</> },
    { roll: 5, name: "d4", upgrade: <>-5, -4, -3, -2</>},
    { roll: 6, name: "d6", upgrade: <>2, 3, 4, 5, 6, 7</> },
    { roll: 7, name: "d6", upgrade: <>3, 4, 5, 6, 6, 6</> },
    { roll: 8, name: "d6", upgrade: <>0, 1, 2, 3, 4, 11</> },
    { roll: 9, name: "d6", upgrade: <>-6, -5, -4, -3, -2, -1</> },
    { roll: 10, name: "d6", upgrade: <>2, 3, 4, 4, 4, 4</> },
    { roll: 11, name: "d8", upgrade: <>-8, -7, -6, -5, -4, -3, -2, -1</> },
    { roll: 12, name: "d8", upgrade: <>1, 2, 3, 4, 5, 6, 7, 8</> },
    { roll: 13, name: "d8", upgrade: <>4, 4, 4, 4, 4, 5, 5, 6</> },
    { roll: 14, name: "d8", upgrade: <>0, 1, 2, 3, 4, 5, 7, 14</> },
    { roll: 15, name: "d10", upgrade: <>0, 1, 2, 3, 4, 5, 6, 7, 8, 9</> },
    { roll: 16, name: "d10", upgrade: <>0, 2, 2, 4, 4, 6, 6, 8, 8, 10</> },
    { roll: 17, name: "d10", upgrade: <>-10, -9, -8, -7, -6, -5, -4, -3, -2, -1</> },
    { roll: 18, name: "d12", upgrade: <>4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 16</> },
    { roll: 19, name: "d12", upgrade: <>-1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11</> },
    { roll: 20, name: "d20", upgrade: <>-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15</> },
];
