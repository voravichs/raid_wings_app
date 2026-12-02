import type { LootTableEntry } from "../lootTableTypes";

type UpgradeLootTableProps = {
    entries: readonly LootTableEntry[];
    dieSides: 8 | 20;
    upgradeLabel: string;
};

export default function UpgradeLootTable({
    entries,
    dieSides,
    upgradeLabel,
}: UpgradeLootTableProps) {
    return (
        <div className="my-4 overflow-x-auto">
            <table className="w-full border-collapse text-left">
                <thead className="bg-accent">
                    <tr>
                        <th scope="col" className="border border-ink/30 px-3 py-2">d{dieSides}</th>
                        <th scope="col" className="border border-ink/30 px-3 py-2">{upgradeLabel}</th>
                    </tr>
                </thead>
                <tbody>
                    {entries.map(({ roll, upgrade }) => (
                        <tr key={roll}>
                            <td className="border border-ink/30 px-3 py-2">{roll}</td>
                            <td className="border border-ink/30 px-3 py-2">{upgrade}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
