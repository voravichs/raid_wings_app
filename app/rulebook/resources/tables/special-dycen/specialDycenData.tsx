import { Dycen, MV } from "@/mdx-components";
import type { LootTableEntry } from "../lootTableTypes";

export const specialDycenData: readonly LootTableEntry[] = [
    { roll: 1, name: "d6", upgrade: <>2, 4, 6, 8, 10, 12</> },
    { roll: 2, name: "d4", upgrade: <>3, 4, 5, 6 | Special Feature: Whenever you roll the highest value on this Dycen, add 1 to each face. When you roll the lowest value, subtract 1 from each face.</> },
    { roll: 3, name: "d4", upgrade: <>1, 2, 3, 4 | Special Feature: Roll this <Dycen/> thrice and sum the values. If any two values a match, roll again and add it to the sum.</> },
    { roll: 4, name: "d4", upgrade: <>0, 0, 0, 40</> },
    { roll: 5, name: "d6", upgrade: <>0, 5, 10, 15, 20, 25 | Special feature: After every roll, permanantly reduce the value on the dice face by 5.</> },
    { roll: 6, name: "d8", upgrade: <>-8. -6, -4, -2, 2, 4 , 6, 8 | Special Feature: After seeing the result, you may change the target of your attack.</> },
    { roll: 7, name: "d10", upgrade: <>1, 2, 3, 4, 5, 6, 7, 8, 9 , 10 | Special feature: When you roll this <Dycen/>, you may play Higher or Lower. Reroll, and if the value is matches your guess, sum the values, otherwise take the first value.</> },
    { roll: 8, name: "d10", upgrade: <>3, 4, 5, 6, 7, 8, 9, 10, 11, 12 | Special Feature: If you roll a prime number (3, 5, 7, 11), reroll this dice and add to the sum.</> },
    { roll: 9, name: "d12", upgrade: <>-20, -19, -18, -17, -16, -15, -14, -13, -12, -11, -10, -9, -8, -7, 6, -5, -4, -3, -2, -1</>},
    { roll: 10, name: "d20", upgrade: <>1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20</> },
];

