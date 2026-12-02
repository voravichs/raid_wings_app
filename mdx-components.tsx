import type { ComponentProps } from "react";
import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import { FaDiceD6 } from "react-icons/fa6";

function MdxFaDiceD6({
    className,
    ...props
}: ComponentProps<typeof FaDiceD6>) {
    return (
        <FaDiceD6
            {...props}
            className={`inline-block align-[-0.125em] text-sky-dark ${className ?? ""} size-5`}
        />
    );
}

function MdxMovementIcon({
    className,
    style,
}: Pick<ComponentProps<typeof Image>, "className" | "style">) {
    return (
        <Image
            src="/icons/icon.svg"
            alt=""
            aria-hidden="true"
            width={20}
            height={20}
            className={`inline-block align-[-0.125em] size-5 ${className ?? ""}`}
            style={style}
        />
    );
}

export { MdxFaDiceD6 as Dycen };
export { MdxMovementIcon as MV };

export function useMDXComponents(components: MDXComponents): MDXComponents {
    return {
        ...components,
        Dycen: MdxFaDiceD6,
        MV: MdxMovementIcon,
    };
}
