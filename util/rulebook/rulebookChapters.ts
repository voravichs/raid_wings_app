export const rulebookChapters = [
    {
        title: "Introduction",
        links: [
            { label: "Overview", href: "/rulebook/introduction/overview" },
            { label: "Core Tenets", href: "/rulebook/introduction/core-tenets" },
            { label: "Common Vocabulary", href: "/rulebook/introduction/vocabulary" },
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
                    { label: "Combat Map", href: "/rulebook/rules/combat-nodes/combat-map" },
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
                    { label: "Astra", href: "/rulebook/resources/job-classes/astra" },
                    { label: "Gambit", href: "/rulebook/resources/job-classes/gambit" },
                    { label: "Phoenix", href: "/rulebook/resources/job-classes/phoenix" },
                    { label: "Quill", href: "/rulebook/resources/job-classes/quill" },
                    { label: "Warden", href: "/rulebook/resources/job-classes/warden" },
                    { label: "Zephyr", href: "/rulebook/resources/job-classes/zephyr" },
                ],
            },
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
            { label: "Generating Dungeons", href: "/rulebook/resources/generating-dungeons" },
            { label: "Shop Generator", href: "/rulebook/resources/shop-generator" },
            { label: "Dycen Roller", href: "/rulebook/resources/dycen-roller" },
            { label: "Dice Calculator", href: "/rulebook/resources/dice-calc" },
        ],
    },
];
