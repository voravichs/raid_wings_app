import { useRef, useState } from "react";
import Image from "next/image";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import ContentCard from "@/components/ui/ContentCard";
import SuggestionRoller from "./SuggestionRoller";
import {
    getWingkinPortraitPath,
    getWingkinVariations,
    type Wingkin,
    type WingkinVariation,
    WINGKIN_OPTIONS,
} from "@/util/characters";

const wingkinSuggestions = ["Avia", "Avia", "Avia", "Draco", "Lepido", "Chiro"] as const satisfies readonly Wingkin[];

type WingkinSelectionProps = {
    value: Wingkin | "";
    onChange: (value: Wingkin | "") => void;
    portraitVariation: WingkinVariation | "";
    onPortraitVariationChange: (value: WingkinVariation) => void;
    portraitColor: number | null;
    onPortraitColorChange: (value: number) => void;
};

export default function WingkinSelection({
    value,
    onChange,
    portraitVariation,
    onPortraitVariationChange,
    portraitColor,
    onPortraitColorChange,
}: WingkinSelectionProps) {
    const reduceMotion = useReducedMotion();
    const selectionRef = useRef<HTMLDivElement>(null);
    const [selectionMinHeight, setSelectionMinHeight] = useState<number | null>(null);
    const [step, setStep] = useState<"wingkin" | "variation" | "color">("wingkin");
    const portraitGridColumns = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
    const portraitFrameSize = "aspect-square size-32 sm:size-36 lg:size-40 xl:size-44";
    const portraitImageSizes =
        "(min-width: 1280px) 176px, (min-width: 1024px) 160px, (min-width: 640px) 144px, 128px";

    function selectWingkin(wingkin: Wingkin) {
        const height = selectionRef.current?.getBoundingClientRect().height;
        if (height !== undefined) {
            setSelectionMinHeight(height);
        }
        if (wingkin !== value) {
            onChange(wingkin);
        }
        setStep("variation");
    }

    function returnToWingkinChoices() {
        setStep("wingkin");
    }

    return (
        <fieldset className="relative">
            <legend className="font-serif text-2xl font-bold text-ink lg:pr-56">1. Choose your Wingkin</legend>
            <div className="mt-1 mb-8 flex flex-wrap items-center justify-between gap-3 lg:block lg:pr-56">
                <p className="text-ink/70">Your Wingkin is purely cosmetic, just choose your favorite.</p>
                <div className="ml-auto lg:absolute lg:-top-8 lg:right-0">
                    <SuggestionRoller choice="Wingkin" outcomes={wingkinSuggestions} />
                </div>
            </div>
            <LayoutGroup id="wingkin-selection">
                <div
                    ref={selectionRef}
                    style={selectionMinHeight === null ? undefined : { minHeight: selectionMinHeight }}
                    className={`mt-4 grid min-h-176 gap-6 ${
                        step !== "wingkin" ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"
                    }`}
                >
                    <AnimatePresence mode="popLayout" initial={false}>
                        {WINGKIN_OPTIONS.map((option) => {
                            if (step !== "wingkin" && value !== option.name) {
                                return null;
                            }

                            return (
                                <motion.label
                                    key={option.name}
                                    layout
                                    layoutId={`wingkin-${option.name}`}
                                    initial={{ opacity: 0, scale: 0.94 }}
                                    animate={{
                                        opacity: 1,
                                        scale: step !== "wingkin" && value === option.name ? 1.04 : 1,
                                    }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={
                                        reduceMotion
                                            ? { duration: 0 }
                                            : { type: "spring", stiffness: 280, damping: 26 }
                                    }
                                    onClick={() => {
                                        if (value === option.name) {
                                            selectWingkin(option.name);
                                        }
                                    }}
                                    className={`block cursor-pointer rounded-xl transition-shadow focus-within:ring-2 focus-within:ring-sky ${
                                        value === option.name
                                            ? "ring-2 ring-sky-dark"
                                            : "hover:ring-1 hover:ring-sky-dark/40"
                                    }`}
                                >
                                    <input
                                        type="radio"
                                        name="wingkin"
                                        value={option.name}
                                        checked={value === option.name}
                                        required={step === "wingkin"}
                                        aria-label={`Choose ${option.name}`}
                                        onChange={() => selectWingkin(option.name)}
                                        className="sr-only"
                                    />
                                    <ContentCard className="mt-0 h-full">
                                        <h3 className="font-serif text-2xl font-bold text-ink">
                                            {option.name}
                                        </h3>
                                        <p className="mt-3 text-ink/80">{option.description}</p>
                                        {step !== "wingkin" && value === option.name && (
                                            <div
                                                className={`relative mx-auto mt-5 w-full max-w-64 overflow-hidden rounded-lg ${
                                                    portraitVariation && portraitColor !== null
                                                        ? "border border-sky-dark/25 bg-sky-dark/5"
                                                        : "border-2 border-dashed border-sky-dark/40 bg-sky-dark/5"
                                                } aspect-square`}
                                            >
                                                {portraitVariation && portraitColor !== null ? (
                                                    <Image
                                                        src={getWingkinPortraitPath(
                                                            option.name,
                                                            portraitVariation,
                                                            portraitColor,
                                                        )}
                                                        alt={`${option.name} portrait`}
                                                        fill
                                                        unoptimized
                                                        sizes="(min-width: 1280px) 256px, 100vw"
                                                        className="object-cover"
                                                        style={{ imageRendering: "pixelated" }}
                                                    />
                                                ) : (
                                                    <span className="absolute inset-0 flex items-center justify-center px-4 text-center text-sm text-ink/60">
                                                        Portrait preview
                                                    </span>
                                                )}
                                            </div>
                                        )}
                                    </ContentCard>
                                </motion.label>
                            );
                        })}
                    </AnimatePresence>

                    {value && step !== "wingkin" && (
                        <motion.div
                            key="wingkin-portrait-selector"
                            layout
                            initial={{ opacity: 0, x: reduceMotion ? 0 : 16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={
                                reduceMotion
                                    ? { duration: 0 }
                                    : { duration: 0.25, ease: "easeOut" }
                            }
                            className="sm:col-span-2"
                        >
                            <ContentCard className="mt-0 h-full">
                                {step === "variation" && (
                                    <>
                                        <div className="flex flex-wrap items-start justify-between gap-3">
                                            <div>
                                                <h3 className="font-serif text-2xl font-bold text-ink">
                                                    {value} variation
                                                </h3>
                                                <p className="mt-1 text-sm text-ink/70">
                                                    Choose a portrait style.
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={returnToWingkinChoices}
                                                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-sky-dark/40 px-3 py-2 text-sm font-semibold text-sky-dark transition-colors hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                                            >
                                                <FiArrowLeft aria-hidden="true" />
                                                Wingkin
                                            </button>
                                        </div>
                                        <div
                                            role="group"
                                            aria-label={`${value} portrait variations`}
                                            className={`mt-4 grid max-h-112 ${portraitGridColumns} gap-3 overflow-y-auto overscroll-contain pr-2`}
                                        >
                                            {getWingkinVariations(value).map((variation, index) => (
                                                <button
                                                    key={variation.id}
                                                    type="button"
                                                    aria-label={`Choose ${value} variation ${index + 1}`}
                                                    aria-pressed={portraitVariation === variation.id}
                                                    onClick={() =>
                                                        onPortraitVariationChange(variation.id)
                                                    }
                                                    className={`flex w-full cursor-pointer flex-col items-center rounded-lg border text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark ${
                                                        portraitVariation === variation.id
                                                            ? "border-sky-dark bg-sky-dark/10 ring-2 ring-sky-dark"
                                                            : "border-sky-dark/25 hover:border-sky-dark/60"
                                                    }`}
                                                >
                                                    <span className={`relative block ${portraitFrameSize}`}>
                                                        <Image
                                                            src={getWingkinPortraitPath(
                                                                value,
                                                                variation.id,
                                                                1,
                                                            )}
                                                            alt=""
                                                            fill
                                                            unoptimized
                                                            sizes={portraitImageSizes}
                                                            className="object-cover"
                                                            style={{ imageRendering: "pixelated" }}
                                                        />
                                                    </span>
                                                </button>
                                            ))}
                                        </div>
                                        <div className="mt-2 flex justify-end">
                                            <button
                                                type="button"
                                                disabled={!portraitVariation}
                                                onClick={() => setStep("color")}
                                                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-sky-dark px-4 py-2 font-semibold text-white transition-colors hover:bg-sky disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                                            >
                                                Next
                                                <FiArrowRight aria-hidden="true" />
                                            </button>
                                        </div>
                                    </>
                                )}

                                {step === "color" && portraitVariation && (
                                    <>
                                        <div className="flex flex-wrap items-start justify-between gap-3">
                                            <div>
                                                <h3 className="font-serif text-2xl font-bold text-ink">
                                                    Choose a color
                                                </h3>
                                                <p className="mt-1 text-sm text-ink/70">
                                                    Select your color variation.
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => setStep("variation")}
                                                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-sky-dark/40 px-3 py-2 text-sm font-semibold text-sky-dark transition-colors hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                                            >
                                                <FiArrowLeft aria-hidden="true" />
                                                Variations
                                            </button>
                                        </div>
                                        <div
                                            role="group"
                                            aria-label="Portrait color options"
                                            className={`mt-4 grid max-h-112 ${portraitGridColumns} gap-3 overflow-y-auto overscroll-contain pr-2`}
                                        >
                                            {Array.from({ length: 20 }, (_, index) => index + 1).map(
                                                (color) => (
                                                    <button
                                                        key={color}
                                                        type="button"
                                                        aria-label={`Choose color ${color}`}
                                                        aria-pressed={portraitColor === color}
                                                        onClick={() =>
                                                            onPortraitColorChange(color)
                                                        }
                                                        className={`flex w-full cursor-pointer flex-col items-center rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark ${
                                                            portraitColor === color
                                                                ? "border-sky-dark bg-sky-dark/10 ring-2 ring-sky-dark"
                                                                : "border-sky-dark/25 hover:border-sky-dark/60"
                                                        }`}
                                                    >
                                                        <span className={`relative block ${portraitFrameSize}`}>
                                                            <Image
                                                                src={getWingkinPortraitPath(
                                                                    value,
                                                                    portraitVariation,
                                                                    color,
                                                                )}
                                                                alt=""
                                                                fill
                                                                unoptimized
                                                                sizes={portraitImageSizes}
                                                                className="object-cover"
                                                                style={{
                                                                    imageRendering: "pixelated",
                                                                }}
                                                            />
                                                        </span>
                                                    </button>
                                                ),
                                            )}
                                        </div>
                                    </>
                                )}
                            </ContentCard>
                        </motion.div>
                    )}
                </div>
            </LayoutGroup>
        </fieldset>
    );
}
