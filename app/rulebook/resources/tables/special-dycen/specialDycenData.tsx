import { Dycen, MV } from "@/mdx-components";
import type { LootTableEntry } from "../lootTableTypes";

export const specialDycenData: readonly LootTableEntry[] = [
    { roll: 1, name: "d*", upgrade: <>Roll Minimum: user's base <MV />, Roll Maximum: <MV/> spent within the turn</> },
    { roll: 2, name: "d2", upgrade: <>1, 2 | Special feature: if 2 is rolled, keep rerolling and double the final value of this <Dycen /> for the current roll only.</> },
    { roll: 3, name: "d3", upgrade: <>Roll 3 times on the normal <Dycen/> table. Create a d3 using any values available from the <Dycen/> rolled.</> },
    { roll: 4, name: "d4", upgrade: <>0, 0, 0, 40</> },
    { roll: 5, name: "d5", upgrade: <>5, 10, 15, 20, 25 | Special feature: After every roll, permanantly reduce the value on the dice face by 5.</> },
    { roll: 6, name: "d100", upgrade: <>1-100 | Special feature: The final value of this <Dycen/> is the square root, rounded up, of the value rolled.</> },
    { roll: 7, name: "d7", upgrade: <>7, 7, 7, 7, 7, 7, 7</> },
    { roll: 8, name: "d8", upgrade: <>-8, -7, -6, -5, -4, -3, -2, -1</> },
    { roll: 9, name: "d9", upgrade: <>1, 2, 3, 4, 5, 6, 7, 8, 9 | Special feature: If 9 is rolled, this <Dycen/> turns into a d8 with: 1, 2, 3, 4, 5, 6, 16, 8</> },
    { roll: 10, name: "d20", upgrade: <>1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20</> },
];

