import type { LootTableEntry } from "../lootTableTypes";

type UpgradeLootTableProps = {
    entries: readonly LootTableEntry[];
    dieSides: 6 | 8 | 10 | 20 | 100;
    upgradeLabel: string;
    showNameColumn?: boolean;
    nameColumnLabel?: string;
    showCostColumn?: boolean;
    showUsesColumn?: boolean;
    d100Conversion?: boolean;
};

export default function UpgradeLootTable({
    entries,
    dieSides,
    upgradeLabel,
    showNameColumn = false,
    nameColumnLabel = "Name",
    showCostColumn = false,
    showUsesColumn = false,
    d100Conversion = false,
}: UpgradeLootTableProps) {
    return (
        <div className="my-4 overflow-x-auto">
            <table className="w-full border-collapse text-left">
                <thead className="bg-accent">
                    <tr>
                        <th scope="col" className="border border-ink/30 px-3 py-2 text-center">
                            {d100Conversion ? "d100" : `d${dieSides}`}
                        </th>
                        {showNameColumn && (
                            <th scope="col" className="border border-ink/30 px-3 py-2 text-center">{nameColumnLabel}</th>
                        )}
                        {showCostColumn && (
                            <th scope="col" className="border border-ink/30 px-3 py-2 text-center">Cost</th>
                        )}
                        {showUsesColumn && (
                            <th scope="col" className="border border-ink/30 px-3 py-2 text-center">Uses</th>
                        )}
                        <th scope="col" className="border border-ink/30 px-3 py-2">{upgradeLabel}</th>
                    </tr>
                </thead>
                <tbody>
                    {entries.map(({ roll, name, cost, uses, upgrade }) => (
                        <tr key={roll}>
                            <td className="border border-ink/30 px-3 py-2 text-center">
                                {d100Conversion ? `${(roll - 1) * 5 + 1}-${roll * 5}` : roll}
                            </td>
                            {showNameColumn && (
                                <td className="border border-ink/30 px-3 py-2 text-center">{name}</td>
                            )}
                            {showCostColumn && (
                                <td className="border border-ink/30 px-3 py-2 text-center">{cost}</td>
                            )}
                            {showUsesColumn && (
                                <td className="border border-ink/30 px-3 py-2 text-center">{uses}</td>
                            )}
                            <td className="border border-ink/30 px-3 py-2">{upgrade}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
