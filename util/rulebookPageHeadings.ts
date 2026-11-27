import type { OnThisPageHeading } from "@/components/ui/OnThisPage";

export const rulebookPageHeadings: Record<string, readonly OnThisPageHeading[]> = {
    "/rulebook/overview": [
        { label: "Who are you?", id: "who-are-you" },
        { label: "Game Materials", id: "game-materials" },
        { label: "Getting Started", id: "getting-started" },
    ],
    "/rulebook/session-loop": [
        { label: "Dungeon Runs/ Raid Wings", id: "dungeon-runs-raid-wings" },
        { label: "Character Progession", id: "character-progession" },
    ],
    "/rulebook/dice": [
        { label: " Skill Checks", id: "skill-checks" },
        { label: "Upgrading Dice", id: "upgrading-dice" },
    ],
};
