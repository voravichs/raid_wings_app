import type { ReactNode } from "react";

export default function UpgradeHighlight({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <mark
            style={{ backgroundColor: "light-dark(#fff863, #503b00)" }}
            className={`box-decoration-clone rounded-sm bg-[#fff863] px-0.5 font-semibold text-ink shadow-[inset_0_-2px_0_0_#c38724] ${className}`}
        >
            {children}
        </mark>
    );
}
