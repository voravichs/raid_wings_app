import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

type RulebookPageNavigationProps = {
    nextLabel: string;
    nextHref: string;
};

export default function RulebookPageNavigation({
    nextLabel,
    nextHref,
}: RulebookPageNavigationProps) {
    return (
        <nav
            aria-label="Next rulebook page"
            className="mt-12 border-t border-sky-dark/20 pt-6"
        >
            <Link
                href={nextHref}
                className="group flex items-center justify-between rounded-lg border border-sky-dark/30 px-5 py-4 no-underline transition-colors hover:border-sky-dark hover:bg-sky-dark/5 hover:no-underline"
            >
                <span>
                    <span className="block text-xs font-bold uppercase tracking-wider text-ink/60">
                        Next Destination
                    </span>
                    <span className="mt-1 block text-lg font-bold text-sky-dark">
                        {nextLabel}
                    </span>
                </span>
                <FiArrowRight
                    aria-hidden="true"
                    className="size-5 text-sky-dark transition-transform group-hover:translate-x-1"
                />
            </Link>
        </nav>
    );
}
