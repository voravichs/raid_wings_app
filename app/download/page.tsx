import type { Metadata } from "next";
import MiniHeader from "@/components/ui/MiniHeader";

export const metadata: Metadata = {
    title: "Downloads | Raid Wings",
    description: "Raid Wings downloads are under construction.",
};

export default function DownloadsPage() {
    return (
        <div className="min-h-screen">
            <MiniHeader />
            <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-6 text-center">
                <div>
                    <h1 className="font-serif text-4xl font-bold text-ink sm:text-5xl">
                        Downloads
                    </h1>
                    <p className="mt-4 text-xl text-ink/70">Under construction.</p>
                </div>
            </main>
        </div>
    );
}
