import Image from "next/image";
import type { ReactNode } from "react";

type JobClassStatsProps = {
    hp: number | string;
    mv: number | string;
    roleplaySkill: string;
    roleplayDescription: ReactNode;
};

export default function JobClassStats({
    hp,
    mv,
    roleplaySkill,
    roleplayDescription,
}: JobClassStatsProps) {
    return (
        <section className="my-8" aria-label="Job class stats">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <article className="rounded-xl border border-sky-dark/25 bg-sky-dark/5 px-8 pb-8">
                    <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-sky-dark">
                        HP
                    </h3>
                    <p className="font-serif text-4xl font-bold leading-none text-ink">
                        {hp}
                    </p>
                </article>

                <article className="rounded-xl border border-sky-dark/25 bg-sky-dark/5 px-8 pb-8">
                    <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-sky-dark">
                        MV
                    </h3>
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
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-sky-dark">
                    Roleplay Skill
                </h3>
                <p className="font-serif text-2xl font-bold text-sky-dark">
                    {roleplaySkill}
                </p>
                <div className="mt-2 leading-7 text-ink/80">
                    {roleplayDescription}
                </div>
            </article>
        </section>
    );
}
