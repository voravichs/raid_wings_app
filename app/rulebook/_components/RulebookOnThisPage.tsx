"use client";

import { usePathname } from "next/navigation";
import OnThisPage from "@/components/ui/OnThisPage";
import { rulebookPageHeadings } from "@/util/rulebookPageHeadings";

export default function RulebookOnThisPage() {
    const pathname = usePathname();

    return <OnThisPage headings={rulebookPageHeadings[pathname] ?? []} />;
}
