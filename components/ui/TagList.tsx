type TagListProps = Readonly<{
    tags: readonly string[];
}>;

export default function TagList({ tags }: TagListProps) {
    return (
        <div
            aria-label="Tags"
            className="my-4 flex flex-wrap gap-2"
        >
            {tags.map((tag) => (
                <span
                    key={tag}
                    className="rounded-xl border border-sky-dark/25 bg-sky-dark/10 px-4 py-2 text-xs font-bold uppercase tracking-wide text-sky-dark"
                >
                    {tag}
                </span>
            ))}
        </div>
    );
}
