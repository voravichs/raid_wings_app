"use client";

import { useMemo, useState } from "react";
import { FiRefreshCw } from "react-icons/fi";
import { Dycen } from "@/mdx-components";
import { itemData } from "@/app/rulebook/resources/tables/items/itemData";
import { passiveData } from "@/app/rulebook/resources/tables/passives/passiveData";
import { dycenData } from "@/app/rulebook/resources/tables/dycen/dycenData";
import { specialDycenData } from "@/app/rulebook/resources/tables/special-dycen/specialDycenData";
import type { LootTableEntry } from "@/app/rulebook/resources/tables/lootTableTypes";
import RulebookTokenText from "@/components/ui/RulebookTokenText";
import { enhancedPassives } from "@/util/rulebook/enhancedPassives";

type RewardKind = "Passive" | "Item" | "Dycen";

type GeneratedReward = {
    id: string;
    kind: RewardKind;
    entry: LootTableEntry;
    categoryRoll: number;
    tableRoll: number;
};

type ShopStock = {
    specialDycen: LootTableEntry;
    specialRoll: number;
    enhancedPassives: readonly GeneratedReward[];
    normalRewards: readonly GeneratedReward[];
};

function createRandom(seed: string) {
    let state = [...seed].reduce(
        (hash, character) => Math.imul(hash ^ character.charCodeAt(0), 16777619),
        2166136261,
    ) >>> 0;

    return () => {
        state += 0x6d2b79f5;
        let value = state;
        value = Math.imul(value ^ (value >>> 15), value | 1);
        value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
        return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
}

function rollDie(random: () => number, sides: number) {
    return Math.floor(random() * sides) + 1;
}

function randomEntry<T extends LootTableEntry>(
    data: readonly T[],
    random: () => number,
) {
    const roll = rollDie(random, data.length);
    return { entry: data[roll - 1], roll };
}

function generateEnhancedPassives(random: () => number): GeneratedReward[] {
    const available = [...passiveData];
    return Array.from({ length: 2 }, (_, index) => {
        const picked = rollDie(random, available.length);
        const entry = available.splice(picked - 1, 1)[0];
        return {
            id: `enhanced-${index}-${entry.roll}`,
            kind: "Passive",
            entry,
            categoryRoll: 2,
            tableRoll: entry.roll,
        };
    });
}

function generateNormalReward(random: () => number, index: number): GeneratedReward {
    let categoryRoll = rollDie(random, 4);
    while (categoryRoll === 1) categoryRoll = rollDie(random, 4);

    const table =
        categoryRoll === 2
            ? passiveData
            : categoryRoll === 3
              ? itemData
              : dycenData;
    const kind: RewardKind =
        categoryRoll === 2 ? "Passive" : categoryRoll === 3 ? "Item" : "Dycen";
    const { entry, roll } = randomEntry(table, random);

    return {
        id: `normal-${index}-${kind}-${entry.roll}`,
        kind,
        entry,
        categoryRoll,
        tableRoll: roll,
    };
}

function generateShop(seed: string): ShopStock {
    const random = createRandom(seed);
    const specialRoll = rollDie(random, 20);
    const specialDycen = specialDycenData[(specialRoll - 1) % specialDycenData.length];

    return {
        specialDycen,
        specialRoll,
        enhancedPassives: generateEnhancedPassives(random),
        normalRewards: Array.from({ length: 8 }, (_, index) =>
            generateNormalReward(random, index),
        ),
    };
}

function RewardCard({
    reward,
    enhanced = false,
    price,
}: {
    reward: GeneratedReward;
    enhanced?: boolean;
    price: number;
}) {
    return (
        <article className="rounded-xl border border-sky-dark/25 bg-paper p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-sky-dark">
                        {reward.kind}
                        {enhanced ? " · Enhanced" : ""}
                    </p>
                    <p className="mt-1 font-serif text-xl font-bold text-ink">
                        {reward.entry.name}
                        {enhanced ? " (Enhanced)" : ""}
                    </p>
                </div>
                <span className="rounded-full bg-amber-500/15 px-3 py-1 text-sm font-bold text-amber-700 in-data-[theme=dark]:text-amber-300">
                    {price} Crystals
                </span>
            </div>
            {reward.kind === "Item" && (
                <p className="mt-3 text-sm font-semibold text-sky-dark">
                    Original cost: {reward.entry.cost ?? "Free"} · Uses:{" "}
                    {reward.entry.uses ?? "∞"}
                </p>
            )}
            <div className="mt-3 text-ink/80">
                {enhanced ? (
                    <RulebookTokenText text={enhancedPassives[reward.entry.name]} />
                ) : (
                    reward.entry.upgrade
                )}
            </div>
        </article>
    );
}

export default function ShopGenerator() {
    const [seed, setSeed] = useState("raid-wings-shop");
    const shop = useMemo(() => generateShop(seed), [seed]);

    return (
        <section aria-labelledby="shop-stock-title">
            <h2 id="shop-stock-title" className="sr-only">
                Generated shop
            </h2>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <label className="min-w-64 flex-1 text-sm font-semibold text-ink">
                    Shop seed
                    <input
                        type="text"
                        value={seed}
                        onChange={(event) => setSeed(event.currentTarget.value)}
                        className="mt-1 block w-full max-w-xl rounded-lg border border-sky-dark/30 bg-paper px-3 py-2 font-normal text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                    />
                </label>
                <button
                    type="button"
                    onClick={() => setSeed(crypto.randomUUID())}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-sky-dark px-4 py-2 font-bold text-white hover:bg-sky focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                >
                    <FiRefreshCw aria-hidden="true" />
                    Generate new shop
                </button>
            </div>

            <section aria-labelledby="special-dycen-title">
                <h3 id="special-dycen-title" className="mb-3 font-serif text-xl font-bold text-ink">
                    Special <Dycen />
                </h3>
                <article className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                            <p className="mt-1 font-serif text-xl font-bold text-ink">
                                {shop.specialDycen.name}
                            </p>
                        </div>
                        <span className="rounded-full bg-amber-500/15 px-3 py-1 text-sm font-bold text-amber-700 in-data-[theme=dark]:text-amber-300">
                            100 Crystals
                        </span>
                    </div>
                    <div className="mt-3 text-ink/80">{shop.specialDycen.upgrade}</div>
                </article>
            </section>

            <section aria-labelledby="enhanced-rewards-title" className="mt-8">
                <h3 id="enhanced-rewards-title" className="mb-3 font-serif text-xl font-bold text-ink">
                    Enhanced offers
                </h3>
                <p className="mb-3 text-sm text-ink/65">
                    Enhanced values come from the bracketed alternatives on the Passive table.
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                    {shop.enhancedPassives.map((reward) => (
                        <RewardCard
                            key={reward.id}
                            reward={reward}
                            enhanced
                            price={150}
                        />
                    ))}
                </div>
            </section>

            <section aria-labelledby="normal-rewards-title" className="mt-8">
                <h3 id="normal-rewards-title" className="mb-3 font-serif text-xl font-bold text-ink">
                    Normal offers
                </h3>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {shop.normalRewards.map((reward) => (
                        <RewardCard
                            key={reward.id}
                            reward={reward}
                            price={reward.kind === "Dycen" ? 50 : 75}
                        />
                    ))}
                </div>
            </section>
        </section>
    );
}
