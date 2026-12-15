import type { ReactNode } from "react";

type ContentCardProps = Readonly<{
    children: ReactNode;
    className?: string;
}>;

export default function ContentCard({ children, className = "mt-8" }: ContentCardProps) {
    return (
        <div className={`${className} overflow-hidden rounded-xl border border-sky-dark/25 bg-sky-dark/5 px-8 py-8 text-ink/80 shadow-sm [&_p:last-of-type]:mb-0`}>
            {children}
        </div>
    );
}
