export const rulebookMdxStyles = {
    content: "max-w-3xl text-ink",
    h1: `
        [&_h1]:scroll-mt-8 [&_h1]:mb-4 [&_h1]:w-fit [&_h1]:-ml-5 [&_h1]:rounded-r-md
        [&_h1]:bg-linear-to-r [&_h1]:from-transparent [&_h1]:from-0% [&_h1]:via-rulebook-heading [&_h1]:via-5% [&_h1]:to-rulebook-heading [&_h1]:to-5%
        [&_h1]:py-1 [&_h1]:pr-8 [&_h1]:pl-8 [&_h1]:font-serif [&_h1]:text-4xl [&_h1]:leading-tight [&_h1]:font-bold [&_h1]:tracking-tight [&_h1]:text-white
        sm:[&_h1]:-ml-8 sm:[&_h1]:pl-8 sm:[&_h1]:text-5xl lg:[&_h1]:-ml-12 lg:[&_h1]:pl-12
    `,
    h2: `
        [&_h2]:scroll-mt-8 [&_h2]:mt-12 [&_h2]:w-fit [&_h2]:-ml-5 [&_h2]:rounded-r-md
        [&_h2]:bg-linear-to-r [&_h2]:from-transparent [&_h2]:from-0% [&_h2]:via-rulebook-heading [&_h2]:via-5% [&_h2]:to-rulebook-heading [&_h2]:to-5%
        [&_h2]:py-1 [&_h2]:pr-8 [&_h2]:pl-8 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:leading-tight [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-white
        sm:[&_h2]:-ml-8 sm:[&_h2]:pl-8 lg:[&_h2]:-ml-12 lg:[&_h2]:pl-12
    `,
    h3: "[&_h3]:scroll-mt-8 [&_h3]:mt-8 [&_h3]:mb-4 [&_h3]:font-serif [&_h3]:text-2xl [&_h3]:leading-snug [&_h3]:font-semibold [&_h3]:font-bold [&_h3]:text-sky-dark [&_h3]:after:mt-2 [&_h3]:after:block [&_h3]:after:h-px [&_h3]:after:w-full [&_h3]:after:bg-gradient-to-r [&_h3]:after:from-transparent [&_h3]:after:via-sky-dark/70 [&_h3]:after:to-transparent",
    h4: "[&_h4]:scroll-mt-8 [&_h4]:mt-8 [&_h4]:mb-2 [&_h4]:font-serif [&_h4]:text-2xl [&_h4]:leading-snug [&_h4]:font-bold [&_h4]:text-sky-dark",
    strong: "[&_strong]:font-extrabold [&_strong]:text-sky-dark",
    paragraph: "[&_p]:mt-4 [&_p]:leading-7 [&_p]:text-ink/80",
    unorderedList: "[&_ul]:my-4 [&_ul]:ml-6 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:text-ink/80",
    orderedList: "[&_ol]:my-4 [&_ol]:ml-6 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:marker:font-semibold [&_ol]:marker:text-sky-dark [&_ol]:text-ink/80 [&_ol_ol]:mt-2 [&_ol_ol]:mb-0 [&_ol_ol]:ml-6",
    listItem: "[&_li]:pl-1 [&_li]:leading-7",
    link: "[&_a]:font-medium [&_a]:text-sky-dark [&_a]:underline [&_a]:decoration-sky-dark/40 [&_a]:underline-offset-4 [&_a]:transition-colors [&_a]:duration-150 [&_a:hover]:text-sky-dark/80 [&_a:hover]:decoration-sky-dark [&_a:focus-visible]:rounded-sm [&_a:focus-visible]:outline-none [&_a:focus-visible]:ring-2 [&_a:focus-visible]:ring-sky [&_a:focus-visible]:ring-offset-2",
    subtitle: "[&_sub]:mt-1 [&_sub]:mb-8 [&_sub]:block [&_sub]:align-baseline [&_sub]:border-l-4 [&_sub]:border-sky [&_sub]:pl-4 [&_sub]:font-serif [&_sub]:text-xl [&_sub]:leading-8 [&_sub]:font-bold [&_sub]:tracking-wide [&_sub]:text-sky-dark sm:[&_sub]:text-2xl",
    horizontalRule: "[&_hr]:my-10 [&_hr]:border-ink/15",
};
