"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Euler, Quaternion } from "three";
import { createThreeDie } from "./threeDice";

export type PolyhedralShape = 3 | 4 | 6 | 8 | 10 | 12 | 20;

type PolyhedralRollerProps = {
    shape: PolyhedralShape;
    faces?: readonly number[];
    onRoll?: (result: number) => void;
    ariaLabel?: string;
    large?: boolean;
};

type DieView = ReturnType<typeof createThreeDie>;

export default function PolyhedralRoller({ shape, faces, onRoll, ariaLabel, large = false }: PolyhedralRollerProps) {
    const reduceMotion = useReducedMotion();
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const dieRef = useRef<DieView | null>(null);
    const animationRef = useRef<number | null>(null);
    const facesRef = useRef(faces);
    const onRollRef = useRef(onRoll);
    const [sceneStatus, setSceneStatus] = useState<{ shape: PolyhedralShape; status: "ready" | "error" } | null>(null);
    const status = sceneStatus?.shape === shape ? sceneStatus.status : "loading";

    useEffect(() => {
        onRollRef.current = onRoll;
    }, [onRoll]);

    useEffect(() => {
        facesRef.current = faces;
        const frame = requestAnimationFrame(() => {
            if (!dieRef.current) return;
            try {
                dieRef.current.setFaces(faces);
            } catch (error) {
                console.error("Could not update Dycen faces:", error);
                setSceneStatus({ shape, status: "error" });
            }
        });
        return () => cancelAnimationFrame(frame);
    }, [faces, shape]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        let die: DieView | undefined;
        const frame = requestAnimationFrame(() => {
            try {
                die = createThreeDie(canvas, shape, facesRef.current);
                dieRef.current = die;
                setSceneStatus({ shape, status: "ready" });
            } catch (error) {
                console.error("Could not initialize 3D Dycen:", error);
                setSceneStatus({ shape, status: "error" });
            }
        });
        return () => {
            cancelAnimationFrame(frame);
            if (animationRef.current !== null) cancelAnimationFrame(animationRef.current);
            animationRef.current = null;
            dieRef.current = null;
            die?.dispose();
        };
    }, [shape]);

    function roll() {
        const activeDie = dieRef.current;
        if (!activeDie) return;
        const die = activeDie;
        if (animationRef.current !== null) cancelAnimationFrame(animationRef.current);
        const index = Math.floor(Math.random() * shape);
        const start = die.group.quaternion.clone();
        const target = die.orientation(index);
        const startTime = performance.now();

        function finish() {
            animationRef.current = null;
            if (dieRef.current !== die) return;
            die.group.quaternion.copy(target);
            die.render();
            onRollRef.current?.(facesRef.current === undefined ? index + 1 : facesRef.current[index]);
        }

        if (reduceMotion) {
            finish();
            return;
        }

        function animate(now: number) {
            if (dieRef.current !== die) return;
            const progress = Math.min((now - startTime) / 1200, 1);
            if (progress === 1) {
                finish();
                return;
            }
            const eased = 1 - (1 - progress) ** 3;
            const orientation = new Quaternion().slerpQuaternions(start, target, eased);
            const spin = new Quaternion().setFromEuler(new Euler(eased * Math.PI * 4, eased * Math.PI * 4, eased * Math.PI * 2));
            die.group.quaternion.copy(spin).multiply(orientation);
            die.render();
            animationRef.current = requestAnimationFrame(animate);
        }

        animationRef.current = requestAnimationFrame(animate);
    }

    return (
        <div className="flex flex-col items-center">
            <button
                type="button"
                aria-label={ariaLabel ?? (shape === 6 ? "Roll a six-sided die" : `Roll a d${shape}`)}
                onClick={roll}
                disabled={status !== "ready"}
                className={`cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-dark disabled:cursor-not-allowed ${
                    large ? "size-24 sm:size-28" : "size-18 sm:size-20"
                }`}
            >
                <canvas ref={canvasRef} aria-hidden="true" className="size-full" />
            </button>
            {status === "error" && (
                <span role="alert" className="text-center text-xs text-red-700">
                    3D Dycen unavailable. Check that WebGL is supported and enabled.
                </span>
            )}
        </div>
    );
}
