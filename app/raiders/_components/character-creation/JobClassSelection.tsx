"use client";

import Link from "next/link";
import { useState } from "react";
import { FiArrowLeft, FiFeather } from "react-icons/fi";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import JobClassStats from "@/util/job-classes/JobClassStats";
import { JobClassArts, JobClassIntroduction } from "@/util/job-classes/helpers";
import { JOB_CLASS_DATA } from "@/util/job-classes/registry";
import ChoiceCard from "./ChoiceCard";
import SuggestionRoller from "./SuggestionRoller";
import { JOB_CLASS_OPTIONS, type JobClass } from "@/util/characters";

const jobClassSuggestions = ["Astra", "Gambit", "Phoenix", "Quill", "Warden", "Zephyr"] as const satisfies readonly JobClass[];

type JobClassSelectionProps = {
    value: JobClass | "";
    onChange: (value: JobClass) => void;
};

export default function JobClassSelection({ value, onChange }: JobClassSelectionProps) {
    const reduceMotion = useReducedMotion();
    const [showDetails, setShowDetails] = useState(false);
    const focused = showDetails && value !== "";
    const selectedClass = focused ? JOB_CLASS_DATA[value] : null;

    return (
        <fieldset className="relative">
            <legend className="font-serif text-2xl font-bold text-ink lg:pr-56">4. Choose your Job Class</legend>
            <LayoutGroup id="job-class-selection">
                <div
                    className={`mt-4 grid gap-6 lg:mt-8 ${
                        focused
                            ? "grid-cols-1"
                            : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                    }`}
                >
                    <AnimatePresence mode="popLayout" initial={false}>
                        {JOB_CLASS_OPTIONS.filter(
                            (option) => !focused || value === option.name,
                        ).map((option) => (
                            <motion.div
                                key={option.name}
                                layout
                                layoutId={`job-class-${option.name}`}
                                initial={{ opacity: 0, scale: 0.94 }}
                                animate={{
                                    opacity: 1,
                                    scale: focused && value === option.name ? 1.02 : 1,
                                }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={
                                    reduceMotion
                                        ? { duration: 0 }
                                        : { type: "spring", stiffness: 280, damping: 26 }
                                }
                            >
                                <ChoiceCard
                                    name="jobClass"
                                    value={option.name}
                                    selected={value === option.name}
                                    onChange={(jobClass) => {
                                        onChange(jobClass);
                                        setShowDetails(true);
                                    }}
                                    onClick={() => setShowDetails(true)}
                                    title={option.name}
                                    titleClassName={
                                        focused ? "font-serif text-3xl sm:text-4xl" : undefined
                                    }
                                    subtitle={option.subtitle}
                                    description={option.description}
                                    action={
                                        focused && selectedClass ? (
                                            <>
                                                <div className="mb-4 space-y-2 text-ink/80">
                                                    <JobClassIntroduction
                                                        paragraphs={selectedClass.introduction}
                                                    />
                                                </div>
                                                <JobClassStats
                                                    {...selectedClass.stats}
                                                    compact
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowDetails(false)}
                                                    className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-sky-dark/40 px-3 py-2 text-sm font-semibold text-sky-dark transition-colors hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                                                >
                                                    <FiArrowLeft aria-hidden="true" />
                                                    All Job Classes
                                                </button>
                                            </>
                                        ) : undefined
                                    }
                                />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    {selectedClass && (
                        <section
                            className="mx-auto w-full min-w-0 max-w-5xl"
                            aria-label={`${selectedClass.name} job class details`}
                        >
                            <h3 className="mb-6 text-center font-serif text-2xl font-bold text-ink">
                                Class Arts
                            </h3>
                            <JobClassArts arts={selectedClass.classArts} expandable />
                        </section>
                    )}
                </div>
            </LayoutGroup>
            <Link
                href="/rulebook/resources/job-classes"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sky-dark underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-dark"
            >
                <FiFeather aria-hidden="true" />
                Read about the Job Classes
            </Link>
        </fieldset>
    );
}
