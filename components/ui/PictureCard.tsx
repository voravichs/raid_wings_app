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
            <div className="relative h-40 w-full shrink-0 sm:aspect-square sm:h-auto sm:w-1/4">
                {imageSrc ? (
                    <Image
                        src={imageSrc}
                        alt={imageAlt}
                        fill
                        unoptimized
                        sizes="(min-width: 640px) 25vw, 100vw"
                        className="object-cover"
                        style={{ imageRendering: "pixelated" }}
                    />
                ) : (
                    <div
                        role="img"
                        aria-label={`${imageAlt} placeholder`}
                        className="flex h-full min-h-40 items-center justify-center text-sm text-ink/60"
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
