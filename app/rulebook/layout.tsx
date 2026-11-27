import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import MiniHeader from "@/components/ui/MiniHeader";
import { rulebookChapters as chapters } from "@/util/CONSTANTS";
import { rulebookMdxStyles } from "@/util/rulebookMdxStyles";
import ChapterDropdown from "./_components/ChapterDropdown";
import RulebookOnThisPage from "./_components/RulebookOnThisPage";

export const metadata: Metadata = {
    title: "Rulebook | Raid Wings",
    description: "The Raid Wings tabletop role-playing game rulebook.",
};

export default function RulebookLayout({ children }: Readonly<{ children: ReactNode }>) {
    return (
        <div className="min-h-screen">
            <MiniHeader />

            <div className="border-y bg-sky-dark">
                <div className="mx-auto flex max-w-360 items-center gap-3 px-5 py-3 text-sm sm:px-8">
                    {/* <Link href="/" className="font-semibold text-sky-dark hover:underline">
                        Raid Wings
                    </Link>
                    <span aria-hidden="true" className="text-ink/50">/</span>
                    <span className="font-semibold">Rulebook</span> */}
                    {/* <span className="ml-auto hidden text-ink/60 sm:inline">Player guide</span> */}
                </div>
            </div>

            <div className="mx-auto grid max-w-360 grid-cols-1 lg:grid-cols-[15rem_minmax(0,1fr)]">
                <aside className="border-b border-sky-dark/30 px-5 py-5 lg:sticky lg:top-0 lg:max-h-screen lg:overflow-y-auto lg:border-b-0 lg:border-r lg:px-6 lg:py-8">
                    <nav aria-label="Rulebook chapters" className="flex gap-8 overflow-x-auto lg:block">
                        {chapters.map((chapter) => (
                            <section key={chapter.title} className="shrink-0 lg:mb-8">
                                <h2 className="mb-2 text-sm font-bold uppercase tracking-wider text-ink">
                                    {chapter.title}
                                </h2>
                                <ul className="flex gap-4 text-sm lg:block lg:space-y-1">
                                    {chapter.links.map((link) => (
                                        <li key={link.href}>
                                            {"children" in link && link.children ? (
                                                <ChapterDropdown
                                                    label={link.label}
                                                    href={link.href}
                                                    subchapters={link.children}
                                                />
                                            ) : (
                                                <Link
                                                    href={link.href}
                                                    className="block w-full rounded-md px-3 py-2 text-ink/80 transition-colors duration-150 hover:bg-sky-dark/10 hover:text-sky-dark focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky"
                                                >
                                                    {link.label}
                                                </Link>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        ))}
                    </nav>
                </aside>

                <div className="min-w-0 px-5 py-4 sm:px-8 lg:px-12 lg:py-6">
                    <div className="mx-auto grid max-w-5xl grid-cols-1 xl:mx-0 xl:max-w-none xl:grid-cols-[minmax(0,1fr)_13rem]">
                        <main
                            className={Object.values(rulebookMdxStyles).join(" ")}
                        >
                            {children}
                        </main>

                        <RulebookOnThisPage />
                    </div>
                </div>
            </div>
        </div>
    );
}