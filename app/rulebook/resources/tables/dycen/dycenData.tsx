import { Dycen } from "@/mdx-components";
import type { LootTableEntry } from "../lootTableTypes";

export const dycenData: readonly LootTableEntry[] = [
    { roll: 1, name: "d*", upgrade: <>Reroll on this table. Combine your old <Dycen/> with values in the new roll.</> },
    { roll: 2, name: "d2", upgrade: <>0, 10</> },
    { roll: 3, name: "", upgrade: <></> },
    { roll: 4, name: "d4", upgrade: <></> },
    { roll: 5, name: "d6", upgrade: <>-6, -5, -4, -3, -2, -1</>},
    { roll: 6, name: "d6", upgrade: <>3, 4, 5, 6, 6, 6</> },
    { roll: 7, name: "d7", upgrade: <>7, 7, 7, 7, 0, 0, 0</> },
    { roll: 8, name: "d8", upgrade: <>1, 2, 3, 4, 5, 6, 7, 8</> },
    { roll: 9, name: "", upgrade: <></> },
    { roll: 10, name: "", upgrade: <></> },
    { roll: 11, name: "", upgrade: <></> },
    { roll: 12, name: "", upgrade: <></> },
    { roll: 13, name: "", upgrade: <></> },
    { roll: 14, name: "", upgrade: <></> },
    { roll: 15, name: "", upgrade: <></> },
    { roll: 16, name: "", upgrade: <></> },
    { roll: 17, name: "", upgrade: <></> },
    { roll: 18, name: "", upgrade: <></> },
    { roll: 19, name: "", upgrade: <></> },
    { roll: 20, name: "d20", upgrade: <>-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15</> },
];
