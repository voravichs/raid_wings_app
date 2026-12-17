import type { ReactNode } from "react";
import type { Metadata } from "next";
import MiniHeader from "@/components/ui/MiniHeader";
import { rulebookMdxStyles } from "@/util/rulebook/rulebookMdxStyles";

export const metadata: Metadata = {
    title: "Rulebook | Raid Wings",
    description: "The Raid Wings tabletop role-playing game rulebook.",
};

export default function RulebookLayout({ children }: Readonly<{ children: ReactNode }>) {
    return (
        <div className="min-h-screen">
            <MiniHeader />

            <div className=" bg-sky-dark">
                <div className="mx-auto flex max-w-360 items-center gap-3 px-5 py-3 text-sm sm:px-8">
                </div>
            </div>

            <div className="mx-auto grid max-w-360 grid-cols-1 lg:grid-cols-[15rem_minmax(0,1fr)]">
                <div className="min-w-0 px-5 py-4 sm:px-8 lg:px-12 lg:py-8">
                    <div className="mx-auto grid max-w-5xl grid-cols-1 xl:mx-0 xl:max-w-none xl:grid-cols-[minmax(0,1fr)_13rem]">
                        <main
                            className={Object.values(rulebookMdxStyles).join(" ")}
                        >
                            {children}
                        </main>
                    </div>
                </div>
            </div>
        </div>
    );
}