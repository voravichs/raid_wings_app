import Image from "next/image";
import type { ReactNode } from "react";
import { rulebookMdxStyles } from "@/util/rulebook/rulebookMdxStyles";

type JobClassStatsProps = {
    hp: number | string;
    mv: number | string;
    roleplayTraitDescription: ReactNode;
    compact?: boolean;
    display?: "vitals" | "roleplay-trait";
    mvLabel?: string;
    hpEditor?: {
        id: string;
        value: string;
        maxHp: number;
        onChange: (value: string) => void;
        onBlur: () => void;
    };
};

export default function JobClassStats({
    hp,
    mv,
    roleplayTraitDescription,
    compact = false,
    display,
    mvLabel = "MV",
    hpEditor,
}: JobClassStatsProps) {
    if (compact) {
        return (
            <dl
                className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-sky-dark/25 pt-4 text-ink/80 sm:grid-cols-3"
                aria-label="Job class stats"
            >
                <div>
                    <dt className="text-sm font-bold uppercase tracking-wide text-sky-dark">
                        HP
                    </dt>
                    <dd className="font-serif text-4xl font-bold leading-tight text-ink">{hp}</dd>
                </div>
                <div>
                    <dt className="text-sm font-bold uppercase tracking-wide text-sky-dark">
                        MV
                    </dt>
                    <dd>
                        {typeof mv === "number" ? (
                            <span
                                className="flex flex-wrap items-center gap-1"
                                role="img"
                                aria-label={`${mv} movement`}
                            >
                                {Array.from({ length: mv }, (_, index) => (
                                    <Image
                                        key={index}
                                        src="/icons/icon.svg"
                                        alt=""
                                        aria-hidden="true"
                                        width={24}
                                        height={24}
                                        className="size-6"
                                    />
                                ))}
                            </span>
                        ) : (
                            <span className="font-serif text-3xl font-bold leading-tight text-ink">
                                {mv}
                            </span>
                        )}
                    </dd>
                </div>
                <div className="col-span-full text-sm leading-6 text-ink/80">
                    <dt className="mb-4 text-xs font-bold uppercase tracking-wide text-sky-dark">
                        Roleplay Trait
                    </dt>
                    <dd>{roleplayTraitDescription}</dd>
                </div>
            </dl>
        );
    }

    if (display === "vitals") {
        return (
            <section
                className="grid w-full max-w-80 grid-cols-2 gap-3"
                aria-label="Job class stats"
            >
                <article className="rounded-xl border border-sky-dark/25 bg-paper bg-linear-to-b from-sky-dark/5 to-sky-dark/5 px-4 py-5">
                    {hpEditor ? (
                        <>
                            <label
                                htmlFor={hpEditor.id}
                                className="block text-sm font-bold uppercase tracking-wider text-sky-dark"
                            >
                                HP
                            </label>
                            <div className="mt-1 flex items-center justify-center gap-1">
                                <input
                                    id={hpEditor.id}
                                    type="number"
                                    min={0}
                                    step={1}
                                    value={hpEditor.value}
                                    onChange={(event) =>
                                        hpEditor.onChange(event.currentTarget.value)
                                    }
                                    onBlur={hpEditor.onBlur}
                                    className="min-w-0 flex-1 rounded-md border border-sky-dark/25 bg-transparent px-1 py-1 text-center font-serif text-3xl font-bold leading-none text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                                />
                                <span
                                    className="shrink-0 font-serif text-sm font-bold text-ink/70"
                                    aria-label={`Maximum HP: ${hpEditor.maxHp}`}
                                >
                                    / {hpEditor.maxHp}
                                </span>
                            </div>
                        </>
                    ) : (
                        <>
                            <span className="block text-sm font-bold uppercase tracking-wider text-sky-dark">
                                HP
                            </span>
                            <p className="mt-1 text-center font-serif text-4xl font-bold leading-none text-ink">
                                {hp}
                            </p>
                        </>
                    )}
                </article>

                <article className="rounded-xl border border-sky-dark/25 bg-paper bg-linear-to-b from-sky-dark/5 to-sky-dark/5 px-4 py-5">
                    <span className="block text-sm font-bold uppercase tracking-wider text-sky-dark">
                        {mvLabel}
                    </span>
                    {typeof mv === "number" ? (
                        <div
                            className="mx-auto mt-2 grid w-max grid-cols-3 gap-1"
                            role="img"
                            aria-label={`${mv} movement`}
                        >
                            {Array.from({ length: mv }, (_, index) => (
                                <Image
                                    key={index}
                                    src="/icons/icon.svg"
                                    alt=""
                                    aria-hidden="true"
                                    width={24}
                                    height={24}
                                    className="size-6"
                                />
                            ))}
                        </div>
                    ) : (
                        <p className="mt-1 text-center font-serif text-3xl font-bold leading-none text-ink">
                            {mv}
                        </p>
                    )}
                </article>
            </section>
        );
    }

    if (display === "roleplay-trait") {
        return (
            <article className="mt-4 rounded-xl border border-sky-dark/25 bg-sky-dark/5 p-5">
                <h4 className="font-serif text-lg font-bold text-ink">
                    Class roleplay trait
                </h4>
                <div className="mt-5 font-serif text-lg leading-8 text-ink/80">
                    {roleplayTraitDescription}
                </div>
            </article>
        );
    }

    return (
        <section
            className={`my-8 ${rulebookMdxStyles.h3}`}
            aria-label="Job class stats"
        >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <article className="rounded-xl border border-sky-dark/25 bg-sky-dark/5 px-8 pb-8">
                    <h3>HP</h3>
                    <p className="font-serif text-4xl font-bold leading-none text-ink">
                        {hp}
                    </p>
                </article>

                <article className="rounded-xl border border-sky-dark/25 bg-sky-dark/5 px-8 pb-8">
                    <h3>MV</h3>
                    {typeof mv === "number" ? (
                        <div className="flex flex-wrap items-center gap-1">
                            {Array.from({ length: mv }, (_, index) => (
                                <Image
                                    key={index}
                                    src="/icons/icon.svg"
                                    alt=""
                                    aria-hidden="true"
                                    width={24}
                                    height={24}
                                    className="size-6"
                                />
                            ))}
                        </div>
                    ) : (
                        <p className="font-serif text-2xl font-bold leading-none text-ink">
                            {mv}
                        </p>
                    )}
                </article>
            </div>

            <article className="mt-4 rounded-xl border border-sky-dark/25 bg-sky-dark/5 px-8 pb-8">
                <h3>Roleplay Trait</h3>
                <div className="mt-2 leading-7 text-ink/80">
                    {roleplayTraitDescription}
                </div>
            </article>
        </section>
    );
}
