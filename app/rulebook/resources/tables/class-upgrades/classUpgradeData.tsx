import ClassArtCard from "@/components/ui/ClassArtCard";
import { JOB_CLASS_DATA } from "@/util/job-classes/registry";
import { resolveClassUpgrade } from "@/util/job-classes/upgrades";
import type { JobClassData } from "@/util/job-classes/types";
import type { LootTableEntry } from "../lootTableTypes";

function createUpgradeEntries(jobClass: JobClassData): readonly LootTableEntry[] {
    const upgrades = jobClass.classUpgrades ?? [];
    if (
        upgrades.some(({ roll }) => !Number.isInteger(roll) || roll < 1 || roll > 6) ||
        new Set(upgrades.map(({ roll }) => roll)).size !== upgrades.length
    ) {
        throw new Error(`Invalid class upgrade rolls for ${jobClass.name}.`);
    }

    return Array.from({ length: 6 }, (_, index) => {
        const roll = index + 1;
        const upgrade = upgrades.find((entry) => entry.roll === roll);
        if (!upgrade) return { roll, name: "", upgrade: null };

        const art = resolveClassUpgrade(jobClass.classArts, upgrade);
        const { content, ...card } = art;
        return {
            roll,
            name: "art" in upgrade ? art.name : `${art.artType}: ${art.name}`,
            upgrade: (
                <div className="[&>div]:mt-0">
                    <ClassArtCard
                        {...card}
                        id={`${jobClass.name.toLowerCase()}-upgrade-${roll}`}
                        upgraded
                    >
                        {content}
                    </ClassArtCard>
                </div>
            ),
        };
    });
}

export const classUpgradeData = {
    astra: createUpgradeEntries(JOB_CLASS_DATA.Astra),
    gambit: createUpgradeEntries(JOB_CLASS_DATA.Gambit),
    phoenix: createUpgradeEntries(JOB_CLASS_DATA.Phoenix),
    quill: createUpgradeEntries(JOB_CLASS_DATA.Quill),
    warden: createUpgradeEntries(JOB_CLASS_DATA.Warden),
    zephyr: createUpgradeEntries(JOB_CLASS_DATA.Zephyr),
};
