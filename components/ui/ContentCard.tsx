import type { ReactNode } from "react";

type ContentCardProps = Readonly<{
    children: ReactNode;
}>;

export default function ContentCard({ children }: ContentCardProps) {
    return (
        <div className="overflow-hidden rounded-xl border border-sky-dark/25 bg-sky-dark/5 px-8 pb-8 text-ink/80 shadow-sm [&_p:first-of-type]:mt-0 [&_p:last-of-type]:mb-0">
            {children}
        </div>
    );
}
