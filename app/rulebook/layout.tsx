import type { ReactNode } from "react";
import type { Metadata } from "next";
import MiniHeader from "@/components/ui/MiniHeader";
import { rulebookMdxStyles } from "@/util/rulebook/rulebookMdxStyles";
import RulebookSidebar from "./_components/RulebookSidebar";
import RulebookOnThisPage from "./_components/RulebookOnThisPage";

export const metadata: Metadata = {
    title: "Rulebook | Raid Wings",
    description: "The Raid Wings tabletop role-playing game rulebook.",
};

export default function RulebookLayout({ children }: Readonly<{ children: ReactNode }>) {
    return (
        <div className="min-h-screen">
            <MiniHeader />

            <div className="grid w-full grid-cols-1 lg:grid-cols-[20rem_minmax(0,1fr)]">
                <RulebookSidebar />

                <div className="min-w-0 px-8 py-4 sm:px-8 lg:px-12 lg:py-8">
                    <div className="grid w-full grid-cols-1 xl:grid-cols-[minmax(0,1fr)_18rem]">
                        <main
                            className={Object.values(rulebookMdxStyles).join(" ")}
                        >
                            {children}
                        </main>

                        <RulebookOnThisPage />
                    </div>
                </div>
            </div>
        </div>
    );
}