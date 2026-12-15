type ChoiceCardProps<T extends string> = {
    name: string;
    value: T;
    selected: boolean;
    onChange: (value: T) => void;
    title: string;
    subtitle?: string;
    description: string;
    flavorText?: string;
};

export default function ChoiceCard<T extends string>({
    name,
    value,
    selected,
    onChange,
    title,
    subtitle,
    description,
    flavorText,
}: ChoiceCardProps<T>) {
    return (
        <label
            className={`cursor-pointer rounded-xl border p-4 transition-colors focus-within:ring-2 focus-within:ring-sky ${
                selected
                    ? "border-sky-dark bg-sky-dark/10"
                    : "border-sky-dark/25 bg-paper hover:border-sky-dark/60 hover:bg-sky-dark/5"
            }`}
        >
            <input
                type="radio"
                name={name}
                value={value}
                checked={selected}
                required
                onChange={() => onChange(value)}
                className="sr-only"
            />
            <span className="min-w-0">
                <span className="block font-bold text-ink">{title}</span>
                {subtitle && (
                    <span className="mt-1 block font-serif text-sm italic text-sky-dark">
                        {subtitle}
                    </span>
                )}
                {flavorText && (
                    <span className="mt-1 block text-xs leading-5 text-ink/65">
                        {flavorText}
                    </span>
                )}
                <span className="mt-1 block text-sm leading-6 text-sky-dark">{description}</span>
            </span>
        </label>
    );
}
