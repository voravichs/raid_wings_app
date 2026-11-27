export const navItems = [
  { label: "Lore", href: "/lore" },
  { label: "Rulebook", href: "/rulebook" },
  { label: "VTT", href: "/vtt" },
  { label: "Download", href: "/download" },
];

export const rulebookChapters = [
    {
        title: "Introduction",
        links: [
            { label: "Overview", href: "/rulebook/overview" },
        ],
    },
    {
        title: "Core Rules",
        links: [
            { label: "Session Loop", href: "/rulebook/session-loop" },
            { label: "Dice", href: "/rulebook/dice" },
            { label: "Characters", href: "/rulebook/characters" },
            { label: "Dungeons", href: "/rulebook/dungeons" },
            {
                label: "Combat Nodes",
                href: "/rulebook/combat-nodes",
                children: [
                    { label: "Round Types", href: "/rulebook/dungeons/rounds" },
                    { label: "Telegraphs and Scanning", href: "/rulebook/dungeons/telegraph" },
                    { label: "Player Actions", href: "/rulebook/dungeons/player" },
                    { label: "Boss Tags, Terms, and AOEs", href: "/rulebook/dungeons/boss" },
                    { label: "Death and Raid Wipes", href: "/rulebook/dungeons/death" },
                    { label: "Rewards", href: "/rulebook/dungeons/rewards" },
                ],
            },
            {
                label: "Non-Combat Nodes",
                href: "/rulebook/non-combat-nodes",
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
        title: "Take Flight",
        links: [
            {
                label: "Character Creation",
                href: "/rulebook/character-creation",
                children: [
                    { label: "Astra", href: "/rulebook/character-creation/astra" },
                    { label: "Blitz", href: "/rulebook/character-creation/blitz" },
                    { label: "Phoenix", href: "/rulebook/character-creation/phoenix" },
                    { label: "Quill", href: "/rulebook/character-creation/quill" },
                    { label: "Warden", href: "/rulebook/character-creation/warden" },
                    { label: "Zephyr", href: "/rulebook/character-creation/zephyr" },
                ],
            },
            { label: "Randomized Dungeons", href: "/rulebook/randomized-dungeons" },
            {
                label: "Loot",
                href: "/rulebook/loot",
                children: [
                    { label: "Loot Tables", href: "/rulebook/loot/loot-tables" },
                    { label: "Item Descriptions", href: "/rulebook/loot/item-descriptions" },
                ],
            },
        ],
    },
];