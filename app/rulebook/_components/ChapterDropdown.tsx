"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { FiArrowRight, FiChevronDown } from "react-icons/fi";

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
    "group flex min-w-0 flex-1 cursor-pointer items-center justify-between rounded-md px-3 py-2 no-underline decoration-sky-dark/30 underline-offset-4 transition-colors duration-150 hover:bg-sky-dark/10 hover:text-sky-dark hover:underline hover:decoration-sky-dark focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky";

function isActivePath(pathname: string, href: string) {
    return pathname.replace(/\/+$/, "") === href.replace(/\/+$/, "");
}

export default function ChapterDropdown({
    label,
    href,
    subchapters,
}: ChapterDropdownProps) {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const subchaptersId = useId();
    const isParentActive = isActivePath(pathname, href);
    const activeSubchapter = subchapters.find((subchapter) =>
        isActivePath(pathname, subchapter.href),
    );

    useEffect(() => {
        if (activeSubchapter) {
            setIsOpen(true);
        }
    }, [activeSubchapter]);

    return (
        <>
            <div className="flex items-center gap-1">
                <Link
                    href={href}
                    aria-current={isParentActive ? "page" : undefined}
                    className={`${parentLinkClassName} ${
                        isParentActive
                            ? "bg-sky-dark/10 font-semibold text-sky-dark"
                            : "text-ink/80"
                    }`}
                >
                    <span>{label}</span>
                    <FiArrowRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-sky-dark/70 transition-transform duration-150 group-hover:translate-x-0.5"
                    />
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
                className="mt-1 ml-4 space-y-1 border-l border-ink/10 pl-2 text-sm"
            >
                {subchapters.map((subchapter) => (
                    <li key={subchapter.href}>
                        <Link
                            href={subchapter.href}
                            aria-current={isActivePath(pathname, subchapter.href) ? "page" : undefined}
                            className={`block w-full cursor-pointer rounded-md px-3 py-1.5 no-underline decoration-sky-dark/30 underline-offset-4 transition-colors duration-150 hover:bg-sky-dark/10 hover:text-sky-dark hover:underline hover:decoration-sky-dark focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky ${
                                isActivePath(pathname, subchapter.href)
                                    ? "bg-sky-dark/10 font-semibold text-sky-dark"
                                    : "text-ink/70"
                            }`}
                        >
                            {subchapter.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </>
    );
}
