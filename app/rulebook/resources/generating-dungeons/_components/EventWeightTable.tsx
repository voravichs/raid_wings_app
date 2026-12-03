const EVENTS = [
    { roll: 1, name: "Event", weight: 1 },
    { roll: 2, name: "Lore", weight: 1 },
    { roll: 3, name: "Loot", weight: 1 },
    { roll: 4, name: "Shop", weight: 2 },
    { roll: 5, name: "Upgrade", weight: 2 },
    { roll: 6, name: "Rest", weight: 3 },
] as const;

export default function EventWeightTable() {
    return (
        <div className="my-4 overflow-x-auto">
            <table className="w-full border-collapse text-left">
                <thead className="bg-accent">
                    <tr>
                        <th scope="col" className="border border-ink/30 px-3 py-2">d6</th>
                        <th scope="col" className="border border-ink/30 px-3 py-2">Event</th>
                        <th scope="col" className="border border-ink/30 px-3 py-2">Weight</th>
                    </tr>
                </thead>
                <tbody>
                    {EVENTS.map(({ roll, name, weight }) => (
                        <tr key={roll}>
                            <td className="border border-ink/30 px-3 py-2">{roll}</td>
                            <td className="border border-ink/30 px-3 py-2">{name}</td>
                            <td className="border border-ink/30 px-3 py-2">{weight}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
