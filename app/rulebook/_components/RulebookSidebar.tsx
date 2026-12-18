"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { rulebookChapters as chapters } from "@/util/rulebook/rulebookChapters";
import ChapterDropdown from "./ChapterDropdown";
import GradientRule from "@/components/ui/GradientRule";
import RulebookSearch from "./RulebookSearch";

function isActivePath(pathname: string, href: string) {
    return pathname.replace(/\/+$/, "") === href.replace(/\/+$/, "");
}

export default function RulebookSidebar() {
    const pathname = usePathname();

    return (
        <aside className="border-b border-sky-dark/30 px-5 py-5 lg:sticky lg:top-16 lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto lg:border-b-0 lg:border-r lg:px-6 lg:py-8">
            <RulebookSearch />
            <nav aria-label="Rulebook chapters" className="flex gap-8 overflow-x-auto lg:block">
                {chapters.map((chapter) => (
                    <section key={chapter.title} className="shrink-0 lg:mb-8">
                        <h2 className="mb-2 text-xl font-bold uppercase tracking-wider text-ink">
                            {chapter.title}
                        </h2>
                        <GradientRule />
                        <ul className="flex gap-4 text-normal lg:block lg:space-y-1 lg:pl-4">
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
                                            aria-current={isActivePath(pathname, link.href) ? "page" : undefined}
                                            className={`block w-full cursor-pointer rounded-md px-3 py-2 no-underline decoration-sky-dark/30 underline-offset-4 transition-colors duration-150 hover:bg-sky-dark/10 hover:text-sky-dark hover:underline hover:decoration-sky-dark focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky ${
                                                isActivePath(pathname, link.href)
                                                    ? "bg-sky-dark/10 font-semibold text-sky-dark"
                                                    : "text-ink/80"
                                            }`}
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
    );
}
