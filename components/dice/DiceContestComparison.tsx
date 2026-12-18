"use client";

import { useState } from "react";

type Outcome = Readonly<{
    value: number;
    probability: number;
}>;

type ContestKind = "d6" | "d6-plus-two" | "two-d6";

type Contest = Readonly<{
    id: ContestKind;
    name: string;
    playerA: string;
    playerB: string;
    distributionA: readonly Outcome[];
    distributionB: readonly Outcome[];
}>;

type ContestStats = Readonly<{
    expectedA: number;
    expectedB: number;
    tieProbability: number;
    winRateA: number;
    winRateB: number;
    decisiveExpectedA: number;
    decisiveExpectedB: number;
}>;

type SimulatedRoll = Readonly<{
    scoreA: number;
    scoreB: number;
    ties: number;
    winner: string;
}>;

const MAX_DICE = 3;
const MAX_FACES = 100;

function diceSumDistribution(faces: readonly number[], diceCount: number): Outcome[] {
    let totals = new Map<number, number>([[0, 1]]);

    for (let die = 0; die < diceCount; die += 1) {
        const nextTotals = new Map<number, number>();
        for (const [total, probability] of totals) {
            for (const face of faces) {
                const nextTotal = total + face;
                nextTotals.set(
                    nextTotal,
                    (nextTotals.get(nextTotal) ?? 0) + probability / faces.length,
                );
            }
        }
        totals = nextTotals;
    }

    return Array.from(totals, ([value, probability]) => ({
        value,
        probability,
    }));
}

function parseFaceValues(input: string): number[] | null {
    const values = input.split(",").map((value) => value.trim());
    if (
        values.length === 0 ||
        values.length > MAX_FACES ||
        values.some((value) => !/^[+-]?\d+$/.test(value))
    ) {
        return null;
    }

    const parsedValues = values.map(Number);
    return parsedValues.every(
        (value) =>
            Number.isSafeInteger(value) &&
            Math.abs(value) <= Number.MAX_SAFE_INTEGER / MAX_DICE,
    )
        ? parsedValues
        : null;
}

function parseDiceCount(input: string): number | null {
    if (!/^\d+$/.test(input)) {
        return null;
    }

    const count = Number(input);
    return count >= 1 && count <= MAX_DICE ? count : null;
}

function getStats(
    distributionA: readonly Outcome[],
    distributionB: readonly Outcome[],
): ContestStats | null {
    const sortedA = [...distributionA].sort((first, second) => first.value - second.value);
    const sortedB = [...distributionB].sort((first, second) => first.value - second.value);
    let expectedA = 0;
    let expectedB = 0;
    let winProbabilityA = 0;
    let tieProbability = 0;
    let decisiveTotalA = 0;
    let decisiveTotalB = 0;

    for (const outcome of sortedA) {
        expectedA += outcome.value * outcome.probability;
    }
    for (const outcome of sortedB) {
        expectedB += outcome.value * outcome.probability;
    }

    let bIndex = 0;
    let probabilityBLessThanA = 0;
    for (const outcomeA of sortedA) {
        while (bIndex < sortedB.length && sortedB[bIndex].value < outcomeA.value) {
            probabilityBLessThanA += sortedB[bIndex].probability;
            bIndex += 1;
        }

        const probabilityOfTie =
            bIndex < sortedB.length && sortedB[bIndex].value === outcomeA.value
                ? sortedB[bIndex].probability
                : 0;
        winProbabilityA += outcomeA.probability * probabilityBLessThanA;
        tieProbability += outcomeA.probability * probabilityOfTie;
        decisiveTotalA +=
            outcomeA.value * outcomeA.probability * (1 - probabilityOfTie);
        decisiveTotalB +=
            outcomeA.probability * (expectedB - outcomeA.value * probabilityOfTie);
    }

    const decisiveProbability = 1 - tieProbability;
    if (decisiveProbability === 0) {
        return null;
    }

    return {
        expectedA,
        expectedB,
        tieProbability,
        winRateA: winProbabilityA / decisiveProbability,
        winRateB: (decisiveProbability - winProbabilityA) / decisiveProbability,
        decisiveExpectedA: decisiveTotalA / decisiveProbability,
        decisiveExpectedB: decisiveTotalB / decisiveProbability,
    };
}

function rollD6() {
    return Math.floor(Math.random() * 6) + 1;
}

function simulateContest(contest: Contest): SimulatedRoll {
    let ties = 0;

    while (true) {
        const scoreA =
            contest.id === "two-d6"
                ? rollD6() + rollD6()
                : rollD6() + (contest.id === "d6-plus-two" ? 2 : 0);
        const scoreB = rollD6();

        if (scoreA !== scoreB) {
            return {
                scoreA,
                scoreB,
                ties,
                winner: scoreA > scoreB ? contest.playerA : contest.playerB,
            };
        }

        ties += 1;
    }
}

function rollCustomTotal(faces: readonly number[], diceCount: number) {
    let total = 0;
    for (let die = 0; die < diceCount; die += 1) {
        total += faces[Math.floor(Math.random() * faces.length)];
    }
    return total;
}

function simulateCustomContest(
    facesA: readonly number[],
    diceCountA: number,
    facesB: readonly number[],
    diceCountB: number,
): SimulatedRoll {
    let ties = 0;

    while (true) {
        const scoreA = rollCustomTotal(facesA, diceCountA);
        const scoreB = rollCustomTotal(facesB, diceCountB);

        if (scoreA !== scoreB) {
            return {
                scoreA,
                scoreB,
                ties,
                winner: scoreA > scoreB ? "Player A" : "Player B",
            };
        }

        ties += 1;
    }
}

const d6Values = [1, 2, 3, 4, 5, 6];
const d6Distribution = diceSumDistribution(d6Values, 1);
const twoD6Distribution = diceSumDistribution(d6Values, 2);

const contests: readonly Contest[] = [
    {
        id: "d6",
        name: "d6 vs. d6",
        playerA: "Person A",
        playerB: "Person B",
        distributionA: d6Distribution,
        distributionB: d6Distribution,
    },
    {
        id: "d6-plus-two",
        name: "d6+2 vs. d6",
        playerA: "Person with +2",
        playerB: "Person without +2",
        distributionA: diceSumDistribution(d6Values.map((value) => value + 2), 1),
        distributionB: d6Distribution,
    },
    {
        id: "two-d6",
        name: "2d6 vs. d6",
        playerA: "Person rolling 2d6",
        playerB: "Person rolling 1d6",
        distributionA: twoD6Distribution,
        distributionB: d6Distribution,
    },
];

function formatNumber(value: number) {
    return value.toFixed(2);
}

function formatPercent(value: number) {
    return `${(value * 100).toFixed(2)}%`;
}

export default function DiceContestComparison() {
    const [lastRolls, setLastRolls] = useState<Partial<Record<ContestKind, SimulatedRoll>>>({});
    const [facesAInput, setFacesAInput] = useState("1, 2, 3, 4, 5, 6");
    const [facesBInput, setFacesBInput] = useState("1, 2, 3, 4, 5, 6");
    const [diceCountAInput, setDiceCountAInput] = useState("1");
    const [diceCountBInput, setDiceCountBInput] = useState("1");
    const [customRoll, setCustomRoll] = useState<SimulatedRoll | null>(null);

    const facesA = parseFaceValues(facesAInput);
    const facesB = parseFaceValues(facesBInput);
    const diceCountA = parseDiceCount(diceCountAInput);
    const diceCountB = parseDiceCount(diceCountBInput);
    const customInputError =
        diceCountA === null || diceCountB === null
            ? `Dice counts must be between 1 and ${MAX_DICE}.`
            : facesA === null || facesB === null
              ? `Enter 1 to ${MAX_FACES} comma-separated whole-number face values for each die.`
              : null;
    const customDistributions =
        facesA !== null && facesB !== null && diceCountA !== null && diceCountB !== null
            ? {
                  a: diceSumDistribution(facesA, diceCountA),
                  b: diceSumDistribution(facesB, diceCountB),
              }
            : null;
    const customStats =
        customDistributions === null
            ? null
            : getStats(customDistributions.a, customDistributions.b);

    function rollContest(contest: Contest) {
        const result = simulateContest(contest);
        setLastRolls((current) => ({ ...current, [contest.id]: result }));
    }

    function rollCustomContest() {
        if (
            customStats === null ||
            facesA === null ||
            facesB === null ||
            diceCountA === null ||
            diceCountB === null
        ) {
            return;
        }

        setCustomRoll(simulateCustomContest(facesA, diceCountA, facesB, diceCountB));
    }

    return (
        <section className="my-8">

            <div className="mt-8 rounded-xl border border-sky-dark/25 bg-sky-dark/5 p-5">
                <h3 id="custom-dycen" className="text-xl font-semibold">Custom Dycen</h3>
                <p className="mt-2 text-sm text-ink/70">
                    Enter 1 to {MAX_FACES} comma-separated whole-number face values for Dycen.
                    Repeated values represent separate faces. Choose 1 to {MAX_DICE} Dycen per player;
                    their values are summed.
                </p>

                <div className="mt-5 grid gap-5 md:grid-cols-2">
                    <fieldset className="space-y-3">
                        <legend className="mb-2 font-semibold">Player A</legend>
                        <label className="block text-sm font-medium">
                            <span className="mb-1 block">Number of Dycen</span>
                            <input
                                type="number"
                                min={1}
                                max={MAX_DICE}
                                step={1}
                                value={diceCountAInput}
                                onChange={(event) => {
                                    setDiceCountAInput(event.target.value);
                                    setCustomRoll(null);
                                }}
                                className="block w-full rounded-md border border-sky-dark/25 bg-ink/50 px-3 py-2 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                            />
                        </label>
                        <label className="block text-sm font-medium">
                            <span className="mb-1 block">Face values</span>
                            <input
                                type="text"
                                inputMode="text"
                                value={facesAInput}
                                onChange={(event) => {
                                    setFacesAInput(event.target.value);
                                    setCustomRoll(null);
                                }}
                                className="block w-full rounded-md border border-sky-dark/25 bg-ink/50 px-3 py-2 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                            />
                        </label>
                        <p className="text-xs text-ink/60">
                            {facesA === null ? "Enter valid face values." : `${facesA.length} faces per Dycen`}
                        </p>
                    </fieldset>

                    <fieldset className="space-y-3">
                        <legend className="mb-2 font-semibold">Player B</legend>
                        <label className="block text-sm font-medium">
                            <span className="mb-1 block">Number of Dycen</span>
                            <input
                                type="number"
                                min={1}
                                max={MAX_DICE}
                                step={1}
                                value={diceCountBInput}
                                onChange={(event) => {
                                    setDiceCountBInput(event.target.value);
                                    setCustomRoll(null);
                                }}
                                className="block w-full rounded-md border border-sky-dark/25 bg-ink/50 px-3 py-2 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                            />
                        </label>
                        <label className="block text-sm font-medium">
                            <span className="mb-1 block">Face values</span>
                            <input
                                type="text"
                                inputMode="text"
                                value={facesBInput}
                                onChange={(event) => {
                                    setFacesBInput(event.target.value);
                                    setCustomRoll(null);
                                }}
                                className="block w-full rounded-md border border-sky-dark/25 bg-ink/50 px-3 py-2 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                            />
                        </label>
                        <p className="text-xs text-ink/60">
                            {facesB === null ? "Enter valid face values." : `${facesB.length} faces per Dycen`}
                        </p>
                    </fieldset>
                </div>

                {customInputError ? (
                    <p role="alert" className="mt-4 text-sm text-red-700">
                        {customInputError}
                    </p>
                ) : customStats === null ? (
                    <p role="alert" className="mt-4 text-sm text-red-700">
                        These dice always tie, so a winner cannot be determined. Change the face values.
                    </p>
                ) : (
                    <>
                        <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                            <div>
                                <dt className="text-ink/60">Raw expected totals (A / B)</dt>
                                <dd className="font-semibold">
                                    {formatNumber(customStats.expectedA)} / {formatNumber(customStats.expectedB)}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-ink/60">Tie chance</dt>
                                <dd className="font-semibold">
                                    {formatPercent(customStats.tieProbability)}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-ink/60">Win rate after rerolls (A / B)</dt>
                                <dd className="font-semibold">
                                    {formatPercent(customStats.winRateA)} / {formatPercent(customStats.winRateB)}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-ink/60">Non-tie expected totals (A / B)</dt>
                                <dd className="font-semibold">
                                    {formatNumber(customStats.decisiveExpectedA)} /{" "}
                                    {formatNumber(customStats.decisiveExpectedB)}
                                </dd>
                            </div>
                        </dl>
                        <div className="mt-5 flex flex-wrap items-center gap-3">
                            <button
                                type="button"
                                onClick={rollCustomContest}
                                className="rounded-md bg-sky-dark px-3 py-1.5 font-semibold text-white hover:bg-sky-dark/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                            >
                                Roll custom Dycen
                            </button>
                            <p aria-live="polite" className="text-sm text-ink/70">
                                {customRoll
                                    ? `${customRoll.winner} wins ${customRoll.scoreA} to ${customRoll.scoreB}${
                                          customRoll.ties
                                              ? ` after ${customRoll.ties} tie reroll${customRoll.ties === 1 ? "" : "s"}`
                                              : ""
                                      }.`
                                    : "No custom roll yet."}
                            </p>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}
