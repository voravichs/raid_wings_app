"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import { FiEdit2, FiX } from "react-icons/fi";

export default function DiceFaceEditor({ dieIndex, children }: { dieIndex: number; children: ReactNode }) {
    const id = useId();
    const triggerRef = useRef<HTMLButtonElement>(null);
    const popoverRef = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!open) return;

        function positionEditor() {
            const trigger = triggerRef.current;
            const popover = popoverRef.current;
            if (!trigger || !popover) return;

            const anchor = trigger.getBoundingClientRect();
            const panel = popover.getBoundingClientRect();
            const gap = 8;
            const right = anchor.right + gap;
            const leftSide = anchor.left - panel.width - gap;
            const fitsRight = right + panel.width <= window.innerWidth - gap;
            const fitsLeft = leftSide >= gap;
            const left = fitsRight
                ? right
                : fitsLeft
                  ? leftSide
                  : Math.max(gap, Math.min(anchor.left, window.innerWidth - panel.width - gap));
            const preferredTop = fitsRight || fitsLeft
                ? anchor.top
                : anchor.bottom + gap + panel.height <= window.innerHeight - gap
                  ? anchor.bottom + gap
                  : anchor.top - panel.height - gap;
            popover.style.left = `${left}px`;
            popover.style.top = `${Math.max(gap, Math.min(preferredTop, window.innerHeight - panel.height - gap))}px`;
        }

        positionEditor();
        window.addEventListener("resize", positionEditor);
        window.addEventListener("scroll", positionEditor, true);
        return () => {
            window.removeEventListener("resize", positionEditor);
            window.removeEventListener("scroll", positionEditor, true);
        };
    }, [open]);

    return (
        <>
            <button
                ref={triggerRef}
                type="button"
                popoverTarget={id}
                aria-label={`Edit Dycen ${dieIndex + 1} faces`}
                aria-controls={id}
                aria-expanded={open}
                className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-sky-dark/30 text-sky-dark hover:bg-sky-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
            >
                <FiEdit2 aria-hidden="true" />
            </button>
            <div
                ref={popoverRef}
                id={id}
                popover="auto"
                role="dialog"
                aria-label={`Edit Dycen ${dieIndex + 1} faces`}
                onToggle={(event) => setOpen(event.newState === "open")}
                onKeyDown={(event) => {
                    if (event.key === "Escape") {
                        event.preventDefault();
                        event.currentTarget.hidePopover();
                        triggerRef.current?.focus();
                    }
                }}
                style={{ position: "fixed", inset: "auto", margin: 0 }}
                className="z-50 max-h-[calc(100dvh-1rem)] w-48 max-w-[calc(100vw-1rem)] overflow-y-auto rounded-lg border border-sky-dark/30 bg-paper p-3 text-left text-ink shadow-lg"
            >
                <div className="mb-2 flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-ink">Edit Dycen faces</p>
                    <button
                        type="button"
                        aria-label="Close Dycen editor"
                        onClick={() => {
                            popoverRef.current?.hidePopover();
                            triggerRef.current?.focus();
                        }}
                        className="cursor-pointer rounded text-sky-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-dark"
                    >
                        <FiX aria-hidden="true" />
                    </button>
                </div>
                <div className="grid grid-cols-3 gap-2">{children}</div>
            </div>
        </>
    );
}
