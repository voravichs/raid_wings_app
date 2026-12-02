import Image from "next/image";
import type { ReactNode } from "react";

type PictureCardProps = Readonly<{
    children: ReactNode;
    imageAlt: string;
    imageSrc?: string;
}>;

function PictureCard({
    children,
    imageAlt,
    imageSrc,
    imageOnRight = false,
}: PictureCardProps & Readonly<{ imageOnRight?: boolean }>) {
    return (
        <div
            className={`my-6 flex flex-col overflow-hidden rounded-xl border border-sky-dark/25 bg-sky-dark/5 shadow-sm sm:flex-row ${
                imageOnRight ? "sm:flex-row-reverse" : ""
            }`}
        >
            <div className="relative min-h-48 w-full shrink-0 bg-sky-dark/10 sm:aspect-square sm:w-1/3">
                {imageSrc ? (
                    <Image
                        src={imageSrc}
                        alt={imageAlt}
                        fill
                        sizes="(min-width: 640px) 33vw, 100vw"
                        className="object-cover"
                    />
                ) : (
                    <div
                        role="img"
                        aria-label={`${imageAlt} placeholder`}
                        className="flex min-h-48 items-center justify-center text-sm text-ink/60"
                    >
                        Image placeholder
                    </div>
                )}
            </div>
            <div className="min-w-0 flex-1 px-5 pb-6 text-ink/80 [&_p:first-of-type]:mt-0 [&_p:last-of-type]:mb-0">
                {children}
            </div>
        </div>
    );
}

export function LeftPictureCard(props: PictureCardProps) {
    return <PictureCard {...props} />;
}

export function RightPictureCard(props: PictureCardProps) {
    return <PictureCard {...props} imageOnRight />;
}
