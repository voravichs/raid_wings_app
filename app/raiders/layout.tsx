import type { ReactNode } from "react";
import type { Metadata } from "next";
import MiniHeader from "@/components/ui/MiniHeader";

export const metadata: Metadata = {
    title: "Raiders | Raid Wings",
    description: "Create and manage your Raid Wings characters.",
};

export default function RaidersLayout({ children }: Readonly<{ children: ReactNode }>) {
    return (
        <div className="min-h-screen">
            <MiniHeader />
            <main className="w-full">{children}</main>
        </div>
    );
}