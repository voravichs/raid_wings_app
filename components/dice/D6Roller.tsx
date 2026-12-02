"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

const diePips: Record<number, readonly number[]> = {
    1: [4],
    2: [0, 8],
    3: [0, 4, 8],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 2, 3, 5, 6, 8],
};

const faceOrientations: Record<number, Readonly<{ rotateX: number; rotateY: number }>> = {
    1: { rotateX: 0, rotateY: 0 },
    2: { rotateX: 0, rotateY: -90 },
    3: { rotateX: 90, rotateY: 0 },
    4: { rotateX: -90, rotateY: 0 },
    5: { rotateX: 0, rotateY: 90 },
    6: { rotateX: 0, rotateY: 180 },
};

function DieFace({ value, transform }: Readonly<{ value: number; transform: string }>) {
    return (
        <div
            aria-hidden="true"
            style={{ transform, backfaceVisibility: "hidden" }}
            className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-1 rounded-xl border border-sky-dark/20 bg-white p-3 shadow-sm"
        >
            {Array.from({ length: 9 }, (_, index) => (
                <span
                    key={index}
                    className={`size-2 rounded-full ${
                        diePips[value].includes(index) ? "bg-sky-dark" : "bg-transparent"
                    }`}
                />
            ))}
        </div>
    );
}

type D6RollerProps = Readonly<{
    onRoll?: (result: number) => void;
}>;

export default function D6Roller({ onRoll }: D6RollerProps) {
    const [result, setResult] = useState<number | null>(null);
    const [rollCount, setRollCount] = useState(0);
    const reduceMotion = useReducedMotion();
    const orientation = faceOrientations[result ?? 1];

    function rollDie() {
        const nextResult = Math.floor(Math.random() * 6) + 1;
        setResult(nextResult);
        setRollCount((count) => count + 1);
    }

    function handleRollComplete() {
        if (result !== null) {
            onRoll?.(result);
        }
    }

    return (
        <div className="flex justify-center" style={{ perspective: 600 }}>
            <motion.button
                type="button"
                aria-label="Roll a six-sided die"
                onClick={rollDie}
                onAnimationComplete={handleRollComplete}
                animate={{
                    rotateX: rollCount * 720 + orientation.rotateX,
                    rotateY: rollCount * 720 + orientation.rotateY,
                    rotateZ: rollCount * 360,
                }}
                transition={{ duration: reduceMotion ? 0 : 0.75, ease: "easeInOut" }}
                style={{ transformStyle: "preserve-3d" }}
                className="size-16 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-dark"
            >
                <div
                    aria-hidden="true"
                    style={{ transformStyle: "preserve-3d" }}
                    className="relative size-16"
                >
                    <DieFace value={1} transform="translateZ(2rem)" />
                    <DieFace value={2} transform="rotateY(90deg) translateZ(2rem)" />
                    <DieFace value={3} transform="rotateX(90deg) translateZ(2rem)" />
                    <DieFace value={4} transform="rotateX(-90deg) translateZ(2rem)" />
                    <DieFace value={5} transform="rotateY(-90deg) translateZ(2rem)" />
                    <DieFace value={6} transform="rotateY(180deg) translateZ(2rem)" />
                </div>
            </motion.button>
        </div>
    );
}
