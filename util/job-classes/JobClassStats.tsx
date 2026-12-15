import Image from "next/image";
import type { ReactNode } from "react";
import { rulebookMdxStyles } from "@/util/rulebookMdxStyles";

type JobClassStatsProps = {
    hp: number | string;
    mv: number | string;
    roleplayTrait: string;
    roleplayTraitDescription: ReactNode;
    compact?: boolean;
    display?: "vitals" | "roleplay-trait";
};

export default function JobClassStats({
    hp,
    mv,
    roleplayTrait,
    roleplayTraitDescription,
    compact = false,
    display,
}: JobClassStatsProps) {
    if (compact) {
        return (
            <dl
                className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-sky-dark/25 pt-4 text-ink/80 sm:grid-cols-3"
                aria-label="Job class stats"
            >
                <div>
                    <dt className="text-xs font-bold uppercase tracking-wide text-sky-dark">
                        HP
                    </dt>
                    <dd className="font-serif text-3xl font-bold leading-tight text-ink">{hp}</dd>
                </div>
                <div>
                    <dt className="text-xs font-bold uppercase tracking-wide text-sky-dark">
                        MV
                    </dt>
                    <dd>
                        {typeof mv === "number" ? (
                            <span
                                className="flex flex-wrap items-center gap-0.5"
                                role="img"
                                aria-label={`${mv} movement`}
                            >
                                {Array.from({ length: mv }, (_, index) => (
                                    <Image
                                        key={index}
                                        src="/icons/icon.svg"
                                        alt=""
                                        aria-hidden="true"
                                        width={20}
                                        height={20}
                                        className="size-5"
                                    />
                                ))}
                            </span>
                        ) : (
                            <span className="font-serif text-2xl font-bold leading-tight text-ink">
                                {mv}
                            </span>
                        )}
                    </dd>
                </div>
                <div className="col-span-full">
                    <dt className="text-xs font-bold uppercase tracking-wide text-sky-dark">
                        Roleplay Trait
                    </dt>
                    <dd className="font-semibold text-ink">{roleplayTrait}</dd>
                </div>
                <div className="col-span-full text-sm leading-6 text-ink/80">
                    <dt className="sr-only">Roleplay trait description</dt>
                    <dd>{roleplayTraitDescription}</dd>
                </div>
            </dl>
        );
    }

    if (display === "vitals") {
        return (
            <section
                className="grid w-full grid-cols-2 gap-3 sm:w-80"
                aria-label="Job class stats"
            >
                <article className="rounded-xl border border-sky-dark/25 bg-sky-dark/5 px-4 py-5">
                    <span className="block text-sm font-bold uppercase tracking-wider text-sky-dark">
                        HP
                    </span>
                    <p className="mt-1 text-center font-serif text-4xl font-bold leading-none text-ink">
                        {hp}
                    </p>
                </article>

                <article className="rounded-xl border border-sky-dark/25 bg-sky-dark/5 px-4 py-5">
                    <span className="block text-sm font-bold uppercase tracking-wider text-sky-dark">
                        MV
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
            <section
                className={`my-8 ${rulebookMdxStyles.h3}`}
                aria-label="Job class roleplay trait"
            >
                <article className="rounded-xl border border-sky-dark/25 bg-sky-dark/5 px-8 pb-8">
                    <h3>Roleplay Trait</h3>
                    <p className="font-serif text-2xl font-bold text-sky-dark">
                        {roleplayTrait}
                    </p>
                    <div className="mt-2 leading-7 text-ink/80">
                        {roleplayTraitDescription}
                    </div>
                </article>
            </section>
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
                <p className="font-serif text-2xl font-bold text-sky-dark">
                    {roleplayTrait}
                </p>
                <div className="mt-2 leading-7 text-ink/80">
                    {roleplayTraitDescription}
                </div>
            </article>
        </section>
    );
}
