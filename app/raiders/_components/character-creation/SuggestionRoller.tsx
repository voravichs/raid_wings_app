import { useState } from "react";
import PolyhedralRoller from "@/components/dice/PolyhedralRoller";

type SuggestionRollerProps = {
    choice: string;
    outcomes: readonly [string, string, string, string, string, string];
};

export default function SuggestionRoller({ choice, outcomes }: SuggestionRollerProps) {
    const [result, setResult] = useState<number | null>(null);

    return (
        <div role="group" aria-label={`${choice} suggestion`} className="ml-auto flex items-center gap-3">
            <p role="status" aria-atomic="true" className="w-32 text-right text-sm text-ink/70">
                {result === null ? "" : `Suggestion: ${outcomes[result - 1]}`}
            </p>
            <PolyhedralRoller shape={6} onRoll={setResult} />
        </div>
    );
}
