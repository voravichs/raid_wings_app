import Image from "next/image";
import type { ReactNode } from "react";

export default function RulebookCallout({
    title,
    children,
}: Readonly<{ title: string; children: ReactNode }>) {
    return (
        <aside className="my-8 overflow-hidden rounded-xl border border-sky-dark/25 bg-sky-dark/5 shadow-sm">
            <div className="flex items-center gap-2 border-b border-sky-dark/15 bg-sky-dark/10 px-5 py-3">
                <Image
                    src="/icons/icon.svg"
                    alt=""
                    aria-hidden="true"
                    width={16}
                    height={16}
                    className="size-4 shrink-0"
                />
                <span className="text-xs font-bold uppercase tracking-wider text-sky-dark">
                    {title}
                </span>
            </div>
            <div className="px-5 py-4 text-ink/80 [&_p:first-of-type]:mt-0 [&_p:last-of-type]:mb-0">
                {children}
            </div>
        </aside>
    );
}
