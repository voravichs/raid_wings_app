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
                    { label: "Rewards", href: "/rulebook/rules/combat-nodes/rewards" },
                ],
            },
            {
                label: "Event Nodes",
                href: "/rulebook/rules/event-nodes",
                children: [
                    { label: "Campfire", href: "/rulebook/dungeons/campfire" },
                    { label: "Dice Shop", href: "/rulebook/dungeons/dice-shop" },
                    { label: "Event Nodes", href: "/rulebook/dungeons/event-nodes" },
                    { label: "Lore Nodes", href: "/rulebook/dungeons/lore-nodes" },
                ],
            },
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
                label: "Loot",
                href: "/rulebook/resources/loot",
                children: [
                    { label: "Class Upgrades", href: "/rulebook/resources/loot/class-upgrades" },
                    { label: "General Upgrades", href: "/rulebook/resources/loot/general-upgrades" },
                    { label: "Item Descriptions", href: "/rulebook/resources/loot/item-descriptions" },
                ],
            },
            { label: "Dice Calculator", href: "/rulebook/resources/dice-calc" },
        ],
    },
];
