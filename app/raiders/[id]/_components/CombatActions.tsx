import Link from "next/link";
import { motion, useIsPresent, useReducedMotion } from "motion/react";
import { resolveClassUpgrade } from "@/util/job-classes/upgrades";
import type { JobClassData } from "@/util/job-classes/types";

const actions = [
    {
        name: "Scan",
        cost: "2 MV or 1 Dycen",
        description: "Roll Dycen to learn information about a telegraphed attack.",
    },
    {
        name: "Dodge Roll",
        cost: "1 Dycen",
        description: "Roll Dycen and add the result to your MV. While Dodging, spend MV to evade an attack in one straight direction at the same height.",
    },
    {
        name: "Revival Bean",
        cost: "2 Dycen",
        description: "Revive a visible party member at 0 HP to half health; they can act this turn.",
    },
    {
        name: "Use Item",
        cost: "Variable Dycen",
        description: "Use an item according to its own cost and range.",
    },
    {
        name: "Improvise",
        cost: "1 Dycen",
        description: "Attempt an action that warrants a skill check. The cost is refunded if it is extra clever or in-character.",
    },
    {
        name: "Clash",
        cost: "Variable Dycen",
        description: "Commit Dycen and roll them to reduce the damage of an incoming attack.",
    },
] as const;

export default function CombatActions({
    classData,
    upgradeRolls,
}: {
    classData: JobClassData;
    upgradeRolls: readonly number[];
}) {
    const isPresent = useIsPresent();
    const reduceMotion = useReducedMotion();
    const transition = { duration: reduceMotion ? 0 : 0.35, ease: "easeInOut" as const };
    const selectedUpgrades = (classData.classUpgrades ?? []).filter(({ roll }) =>
        upgradeRolls.includes(roll),
    );
    const combatArts = classData.classArts
        .map((baseArt) => {
            const upgrade = selectedUpgrades.find(
                (entry) =>
                    !("art" in entry) && entry.baseArtType === baseArt.artType,
            );
            return upgrade ? resolveClassUpgrade(classData.classArts, upgrade) : baseArt;
        })
        .concat(
            selectedUpgrades
                .filter((upgrade) => "art" in upgrade)
                .map((upgrade) => resolveClassUpgrade(classData.classArts, upgrade)),
        );

    return (
        <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={transition}
            aria-hidden={!isPresent}
            inert={!isPresent}
            className="relative z-0 w-full shrink-0 overflow-hidden"
        >
            <motion.section
                initial={{ y: reduceMotion ? 0 : "-100%" }}
                animate={{ y: 0 }}
                exit={{ y: reduceMotion ? 0 : "-100%" }}
                transition={transition}
                aria-labelledby="combat-actions-title"
                className="border-t border-amber-500/40 bg-accent p-6 sm:p-8"
            >
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                    <h2 id="combat-actions-title" className="font-serif text-2xl font-bold text-ink">
                        Combat actions
                    </h2>
                    <Link
                        href="/rulebook/rules/combat-nodes/player"
                        className="text-sm font-semibold text-sky-dark underline underline-offset-4"
                    >
                        Player action rules
                    </Link>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {actions.map((action) => (
                        <article key={action.name} className="rounded-lg border border-amber-500/30 bg-paper p-3">
                            <h3 className="font-bold text-ink">{action.name}</h3>
                            <p className="mt-1 text-sm font-semibold text-amber-700 in-data-[theme=dark]:text-amber-300">
                                Cost: {action.cost}
                            </p>
                            <p className="mt-1 text-sm text-ink/80">{action.description}</p>
                        </article>
                    ))}
                </div>
                <h3 className="mb-3 mt-6 font-serif text-xl font-bold text-ink">
                    {classData.name} class arts
                </h3>
                <div className="grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {combatArts.map((art) => (
                        <details key={`${art.artType}-${art.name}`} className="rounded-lg border border-amber-500/30 bg-paper p-3">
                            <summary className="cursor-pointer font-bold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500">
                                {art.artType}: {art.name}
                                <span className="mt-1 block text-sm font-semibold text-amber-700 in-data-[theme=dark]:text-amber-300">
                                    Cost: {art.cost ?? (art.tags.includes("Passive") ? "Passive" : "Not specified")}
                                </span>
                            </summary>
                            <p className="mt-1 text-sm italic text-ink/80">{art.description}</p>
                            <div className="mt-3 space-y-2 text-sm text-ink">
                                {art.target !== undefined && <p><strong>Target:</strong> {art.target}</p>}
                                {art.range !== undefined && <p><strong>Range:</strong> {art.range}</p>}
                                {art.trigger !== undefined && <p><strong>Trigger:</strong> {art.trigger}</p>}
                                {art.limit !== undefined && <p><strong>Limit:</strong> {art.limit}</p>}
                                {art.content}
                            </div>
                        </details>
                    ))}
                </div>
            </motion.section>
        </motion.div>
    );
}
