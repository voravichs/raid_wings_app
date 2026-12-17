"use client";

import { useState } from "react";
import PolyhedralRoller from "./PolyhedralRoller";

type D6RollResultProps = Readonly<{
    outcomes: readonly [string, string, string, string, string, string];
    prompt: string;
    resultTemplate: string;
}>;

function formatResult(template: string, result: number, outcome: string) {
    return template.replace(/\{result\}|\{outcome\}/g, (placeholder) =>
        placeholder === "{result}" ? String(result) : outcome,
    );
}

export default function D6RollResult({ outcomes, prompt, resultTemplate }: D6RollResultProps) {
    const [result, setResult] = useState<number | null>(null);
    const output =
        result === null ? prompt : formatResult(resultTemplate, result, outcomes[result - 1]);

    return (
        <div className="my-6 flex flex-col items-center">
            <PolyhedralRoller shape={6} onRoll={setResult} large />
            <p
                role="status"
                aria-atomic="true"
                className="mt-0! text-center text-sm font-medium text-ink/80"
            >
                {output}
            </p>
        </div>
    );
}
