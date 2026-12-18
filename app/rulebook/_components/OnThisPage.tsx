import Link from "next/link";

export type OnThisPageHeading = Readonly<{
    id: string;
    label: string;
    level?: 2 | 3;
}>;

export default function OnThisPage({
    headings,
}: Readonly<{ headings: readonly OnThisPageHeading[] }>) {
    const sections: {
        heading: OnThisPageHeading;
        subheadings: OnThisPageHeading[];
    }[] = [];

    for (const heading of headings) {
        const currentSection = sections[sections.length - 1];
        if (heading.level === 3 && currentSection) {
            currentSection.subheadings.push(heading);
        } else {
            sections.push({ heading, subheadings: [] });
        }
    }

    return (
        <aside className="hidden xl:block">
            <nav aria-label="On this page" className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto px-6">
                <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-ink/60">
                    On this page
                </h2>
                <ul className="space-y-2 border-l border-sky-dark/30 pl-4 text-sm text-ink/70">
                    {sections.map(({ heading, subheadings }) => (
                        <li key={heading.id}>
                            <Link href={`#${heading.id}`} className="font-medium hover:text-sky-dark">
                                {heading.label}
                            </Link>
                            {subheadings.length > 0 && (
                                <ul className="mt-2 ml-1 space-y-2 border-l border-sky-dark/15 pl-3 text-xs text-ink/60">
                                    {subheadings.map((subheading) => (
                                        <li key={subheading.id}>
                                            <Link href={`#${subheading.id}`} className="hover:text-sky-dark">
                                                {subheading.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
}
