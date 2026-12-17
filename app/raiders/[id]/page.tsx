import { Suspense } from "react";
import type { Metadata } from "next";
import CharacterSheet from "./_components/CharacterSheet";

export const metadata: Metadata = {
    title: "Character Sheet | Raid Wings",
    description: "View a detailed Raid Wings character sheet.",
};

type RaiderSheetPageProps = {
    params: Promise<{ id: string }>;
};

async function CharacterSheetRoute({ params }: RaiderSheetPageProps) {
    const { id } = await params;
    return <CharacterSheet characterId={id} />;
}

export default function RaiderSheetPage({ params }: RaiderSheetPageProps) {
    return (
        <Suspense
            fallback={
                <div className="mx-auto w-full max-w-6xl px-5 py-10 text-ink/70 sm:px-8">
                    Loading character sheet...
                </div>
            }
        >
            <CharacterSheetRoute params={params} />
        </Suspense>
    );
}
