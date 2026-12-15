"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { useState } from "react";

type TooltipProps = {
    content: string;
    children: ReactNode;
    className?: string;
};

export default function Tooltip({ content, children, className = "" }: TooltipProps) {
    const [isHovered, setIsHovered] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const reduceMotion = useReducedMotion();

    return (
        <span
            className={`group relative inline-flex ${className}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocusCapture={() => setIsFocused(true)}
            onBlurCapture={() => setIsFocused(false)}
        >
            {children}
            <AnimatePresence initial={false}>
                {(isHovered || isFocused) && (
                    <motion.span
                        key="tooltip"
                        aria-hidden="true"
                        initial={reduceMotion ? false : { opacity: 0, x: "-50%", y: -4, scale: 0.98 }}
                        animate={{ opacity: 1, x: "-50%", y: 0, scale: 1 }}
                        exit={{ opacity: 0, x: "-50%", y: -2, scale: 0.98 }}
                        transition={{ duration: reduceMotion ? 0 : 0.24, ease: "easeOut" }}
                        className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 whitespace-nowrap rounded-md bg-ink px-3 py-1.5 text-sm font-medium text-paper shadow-md"
                    >
                        {content}
                    </motion.span>
                )}
            </AnimatePresence>
        </span>
    );
}
