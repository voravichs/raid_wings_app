"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import { rulebookSearchIndex } from "@/util/rulebook/rulebookSearchIndex";

function normalize(value: string) {
    return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
}

export default function RulebookSearch() {
    const [query, setQuery] = useState("");
    const normalizedQuery = normalize(query.trim());
    const results = useMemo(() => {
        if (normalizedQuery.length < 2) return [];
        const terms = normalizedQuery.split(/\s+/);

        return rulebookSearchIndex
            .map((entry) => {
                const title = normalize(`${entry.title} ${entry.heading ?? ""}`);
                const content = normalize(entry.content);
                if (!terms.every((term) => title.includes(term) || content.includes(term))) {
                    return null;
                }
                const titleMatch = terms.filter((term) => title.includes(term)).length;
                return {
                    ...entry,
                    score: titleMatch * 10 + (entry.heading ? 1 : 0),
                };
            })
            .filter((entry) => entry !== null)
            .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
            .slice(0, 8);
    }, [normalizedQuery]);

    return (
        <div className="relative mb-6 min-w-72 lg:min-w-0">
            <label className="relative block">
                <span className="sr-only">Search the rulebook</span>
                <FiSearch
                    className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-ink/50"
                    aria-hidden="true"
                />
                <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.currentTarget.value)}
                    placeholder="Search the rulebook"
                    className="w-full rounded-lg border border-sky-dark/30 bg-paper py-2 pr-10 pl-10 text-ink placeholder:text-ink/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                />
                {query && (
                    <button
                        type="button"
                        aria-label="Clear search"
                        onClick={() => setQuery("")}
                        className="absolute top-1/2 right-2 flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-ink/60 hover:bg-sky-dark/10"
                    >
                        <FiX aria-hidden="true" />
                    </button>
                )}
            </label>

            {normalizedQuery.length >= 2 && (
                <div className="absolute top-full left-0 z-50 mt-2 max-h-[70vh] w-full overflow-y-auto rounded-xl border border-sky-dark/25 bg-paper p-2 shadow-xl lg:w-80">
                    {results.length > 0 ? (
                        <ul className="space-y-1" aria-label="Rulebook search results">
                            {results.map((result) => (
                                <li key={result.href}>
                                    <Link
                                        href={result.href}
                                        onClick={() => setQuery("")}
                                        className="block cursor-pointer rounded-lg px-3 py-2 text-ink hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                                    >
                                        <span className="block font-semibold text-sky-dark">
                                            {result.heading ?? result.title}
                                        </span>
                                        {result.heading && (
                                            <span className="block text-xs text-ink/55">
                                                {result.title}
                                            </span>
                                        )}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="px-3 py-4 text-sm text-ink/60">
                            No rulebook pages matched “{query}”.
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}
