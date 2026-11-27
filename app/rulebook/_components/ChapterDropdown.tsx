"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { FiChevronDown } from "react-icons/fi";

type Subchapter = Readonly<{
    label: string;
    href: string;
}>;

type ChapterDropdownProps = Readonly<{
    label: string;
    href: string;
    subchapters: readonly Subchapter[];
}>;

const parentLinkClassName =
    "block min-w-0 flex-1 rounded-md px-3 py-2 text-ink/80 transition-colors duration-150 hover:bg-sky-dark/10 hover:text-sky-dark focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky";

export default function ChapterDropdown({
    label,
    href,
    subchapters,
}: ChapterDropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const subchaptersId = useId();

    return (
        <>
            <div className="flex items-center gap-1">
                <Link href={href} className={parentLinkClassName}>
                    {label}
                </Link>
                <button
                    type="button"
                    aria-label={`${isOpen ? "Hide" : "Show"} ${label} subchapters`}
                    aria-expanded={isOpen}
                    aria-controls={subchaptersId}
                    className="flex size-9 shrink-0 items-center justify-center rounded-md text-ink/70 transition-colors hover:bg-sky-dark/10 hover:text-sky-dark focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky"
                    onClick={() => setIsOpen((open) => !open)}
                >
                    <FiChevronDown
                        aria-hidden="true"
                        className={`size-4 transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`}
                    />
                </button>
            </div>
            <ul
                id={subchaptersId}
                hidden={!isOpen}
                className="mt-1 space-y-1 border-l border-ink/10 pl-3 text-sm"
            >
                {subchapters.map((subchapter) => (
                    <li key={subchapter.href}>
                        <Link
                            href={subchapter.href}
                            className="block w-full rounded-md px-3 py-1.5 text-ink/70 transition-colors duration-150 hover:bg-sky-dark/10 hover:text-sky-dark focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky"
                        >
                            {subchapter.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </>
    );
}
