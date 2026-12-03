export const rulebookChapters = [
    {
        title: "Introduction",
        links: [
            { label: "Overview", href: "/rulebook/overview" },
            { label: "Common Vocabulary", href: "/rulebook/vocabulary" },
        ],
    },
    {
        title: "Core Rules",
        links: [
            { label: "Session Loop", href: "/rulebook/rules/session-loop" },
            { label: "Dice", href: "/rulebook/rules/dice" },
            { label: "Characters", href: "/rulebook/rules/characters" },
            {
                label: "Combat Nodes",
                href: "/rulebook/rules/combat-nodes",
                children: [
                    { label: "Player Actions", href: "/rulebook/rules/combat-nodes/player" },
                    { label: "Round Types", href: "/rulebook/rules/combat-nodes/rounds" },
                    { label: "Telegraphs", href: "/rulebook/rules/combat-nodes/telegraph" },
                    { label: "Death and Raid Wipes", href: "/rulebook/rules/combat-nodes/death" },
                ],
            },
            {
                label: "Event Nodes",
                href: "/rulebook/rules/event-nodes",
            },
            { label: "Loot", href: "/rulebook/rules/loot" },
        ],
    },
    {
        title: "Resources",
        links: [
            {
                label: "Job Classes",
                href: "/rulebook/resources/job-classes",
                children: [
                    { label: "Astra", href: "/rulebook/character-creation/astra" },
                    { label: "Blitz", href: "/rulebook/character-creation/blitz" },
                    { label: "Phoenix", href: "/rulebook/character-creation/phoenix" },
                    { label: "Quill", href: "/rulebook/character-creation/quill" },
                    { label: "Warden", href: "/rulebook/character-creation/warden" },
                    { label: "Zephyr", href: "/rulebook/character-creation/zephyr" },
                ],
            },
            { label: "Generating Dungeons", href: "/rulebook/resources/generating-dungeons" },
            { label: "Designing Encounters", href: "/rulebook/resources/designing-encounters" },
            {
                label: "Tables",
                href: "/rulebook/resources/tables",
                children: [
                    { label: "Class Upgrades", href: "/rulebook/resources/tables/class-upgrades" },
                    { label: "Passives", href: "/rulebook/resources/tables/passives" },
                    { label: "Items", href: "/rulebook/resources/tables/items" },
                    { label: "Dycen", href: "/rulebook/resources/tables/dycen" },
                    { label: "Special Dycen", href: "/rulebook/resources/tables/special-dycen" },
                ],
            },
            { label: "Dice Calculator", href: "/rulebook/resources/dice-calc" },
        ],
    },
];
