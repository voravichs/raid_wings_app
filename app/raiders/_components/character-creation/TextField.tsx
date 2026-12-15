type TextFieldProps = {
    name: string;
    label: string;
    placeholder: string;
};

export default function TextField({ name, label, placeholder }: TextFieldProps) {
    return (
        <label className="block">
            <span className="mb-1 block text-sm font-semibold text-ink">{label}</span>
            <input
                name={name}
                required
                maxLength={40}
                placeholder={placeholder}
                className="w-full rounded-lg border border-sky-dark/30 bg-paper px-3 py-2 text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-sky-dark focus:ring-2 focus:ring-sky/40"
            />
        </label>
    );
}
