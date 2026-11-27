import Link from "next/link";

export type OnThisPageHeading = Readonly<{
    id: string;
    label: string;
}>;

export default function OnThisPage({
    headings,
}: Readonly<{ headings: readonly OnThisPageHeading[] }>) {
    return (
        <aside className="hidden xl:block">
            <nav aria-label="On this page" className="sticky top-8 px-6">
                <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-ink/60">
                    On this page
                </h2>
                <ul className="space-y-2 border-l border-sky-dark/30 pl-4 text-sm text-ink/70">
                    {headings.map((heading) => (
                        <li key={heading.id}>
                            <Link href={`#${heading.id}`} className="hover:text-sky-dark">
                                {heading.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
}
