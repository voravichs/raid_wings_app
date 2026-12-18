"use client";

import Link from "next/link";
import Image from "next/image";
import { FiMail, FiMenu, FiX } from "react-icons/fi";
import { FaBluesky } from "react-icons/fa6";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { navItems } from "@/util/navitems";
import Tooltip from "@/components/ui/Tooltip";

export default function MiniHeader() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const reduceMotion = useReducedMotion();

    return (
        <header className="sticky top-0 z-50 bg-sky-dark/80 backdrop-blur-sm">
            <div className="grid grid-cols-12">
                {/* Logo */}
                <div className="col-span-10 sm:col-span-8 xl:col-span-3 px-8 py-2">
                    <Link href="/">
                        <Image 
                            src="/icons/raidwingsicon_white.svg"
                            loading="eager" 
                            alt="Logo" 
                            width={160} 
                            height={58.133331}
                            className="h-12 w-auto mx-auto"
                        />
                    </Link>
                </div>

                {/* Tablet Socials */}
                <div className="hidden sm:block xl:hidden col-span-4 xl:col-span-3">
                    <div className="flex h-full justify-center sm:justify-end gap-8 sm:gap-16 sm:px-16">
                        <Tooltip content="Coming soon">
                            <button type="button" aria-label="Email Raid Wings — coming soon" className="col-span-1 flex cursor-pointer">
                                <FiMail className="my-auto mx-auto size-6 sm:size-8 text-white in-data-[theme=dark]:text-ink transition-all" aria-hidden="true" />
                            </button>
                        </Tooltip>
                        <Tooltip content="Coming soon">
                            <button type="button" aria-label="Raid Wings on Bluesky — coming soon" className="col-span-1 flex cursor-pointer">
                                <FaBluesky className="my-auto mx-auto size-6 sm:size-8 text-white in-data-[theme=dark]:text-ink transition-all" aria-hidden="true" />
                            </button>
                        </Tooltip>
                    </div>
                </div> 
                
                {/* Tablet/Desktop Navigation */}
                <div className="hidden sm:block sm:col-span-12 xl:col-span-6 py-2">
                    <nav aria-label="Primary navigation" className="grid h-full w-full grid-cols-4 items-center">
                        {navItems.map(({ label, href, icon: Icon }) => (
                            <Tooltip key={href} content={label} className="h-full w-full items-center justify-center">
                                <Link
                                    href={href}
                                    aria-label={label}
                                    className="flex h-full w-full items-center justify-center rounded-md px-3 py-2 text-white in-data-[theme=dark]:text-ink transition-colors duration-150 hover:bg-sky-dark/50 focus-visible:bg-paper/20 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky"
                                >
                                    <Icon className="size-8 shrink-0" aria-hidden="true" />
                                </Link>
                            </Tooltip>
                        ))}
                    </nav>
                </div>
                
                {/* Mobile Menu Button */}
                <div className="col-span-2 flex sm:hidden">
                    <button
                        type="button"
                        className="my-auto mx-auto text-white in-data-[theme=dark]:text-ink"
                        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-navigation"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <AnimatePresence initial={false} mode="wait">
                            <motion.span
                                key={isMenuOpen ? "close" : "menu"}
                                className="flex size-10 items-center justify-center"
                                initial={{ opacity: 0, rotate: 90, scale: 0.8 }}
                                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                exit={{ opacity: 0, rotate: -90, scale: 0.8 }}
                                transition={{ duration: 0.16, ease: "easeInOut" }}
                            >
                                {isMenuOpen
                                    ? <FiX className="size-10" aria-hidden="true" />
                                    : <FiMenu className="size-10" aria-hidden="true" />}
                            </motion.span>
                        </AnimatePresence>
                    </button>
                </div>

                {/* Desktop Socials */}
                <div className="hidden xl:block col-span-4 xl:col-span-3">
                    <div className="flex h-full justify-center sm:justify-end gap-8 sm:gap-16 sm:px-16">
                        <Tooltip content="Coming soon">
                            <button type="button" aria-label="Email Raid Wings — coming soon" className="col-span-1 flex cursor-pointer">
                                <FiMail className="my-auto mx-auto size-6 sm:size-8 text-white in-data-[theme=dark]:text-ink transition-all" aria-hidden="true" />
                            </button>
                        </Tooltip>
                        <Tooltip content="Coming soon">
                            <button type="button" aria-label="Raid Wings on Bluesky — coming soon" className="col-span-1 flex cursor-pointer">
                                <FaBluesky className="my-auto mx-auto size-6 sm:size-8 text-white in-data-[theme=dark]:text-ink transition-all" aria-hidden="true" />
                            </button>
                        </Tooltip>
                    </div>
                </div> 

                {/* Mobile Navigation */}
                <div id="mobile-navigation" className="col-span-12 border-t-2 border-white/60 sm:hidden">
                    <AnimatePresence initial={false}>
                        {isMenuOpen && (
                            <motion.div
                                key="mobile-menu"
                                className="grid grid-cols-4 overflow-hidden"
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2, ease: "easeOut" }}
                            >
                                <nav aria-label="Primary navigation" className="col-span-3 font-serif">
                                    <div className="flex flex-col px-8 py-4 gap-4">
                                        {navItems.map(({ label, href, icon: Icon }) => (
                                            <Link
                                                key={href}
                                                href={href}
                                                className="flex items-center gap-3 border-b border-white/50 pb-2 text-xl text-white transition-transform duration-200 ease-out hover:translate-x-2 hover:text-blue-200 focus-visible:translate-x-2"
                                            >
                                                <Icon className="size-6 shrink-0" aria-hidden="true" />
                                                {label}
                                            </Link>
                                        ))}
                                    </div>
                                </nav>

                                {/* Mobile Social Media */}
                                <div className="col-span-1 flex flex-col gap-2 border-l-2 border-white/40 p-2">
                                    <Tooltip content="Coming soon" className="h-1/2 w-full">
                                        <button
                                            type="button"
                                            aria-label="Email Raid Wings — coming soon"
                                            className="flex size-full cursor-pointer items-center justify-center rounded-xl border-2 border-white bg-paper shadow-sm transition-colors duration-150 hover:bg-white focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
                                        >
                                            <FiMail className="size-10 text-sky-dark" aria-hidden="true" />
                                        </button>
                                    </Tooltip>
                                    <Tooltip content="Coming soon" className="h-1/2 w-full">
                                        <button
                                            type="button"
                                            aria-label="Raid Wings on Bluesky — coming soon"
                                            className="flex size-full cursor-pointer items-center justify-center rounded-xl border-2 border-white bg-paper shadow-sm transition-colors duration-150 hover:bg-white focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
                                        >
                                            <FaBluesky className="size-10 text-sky-dark" aria-hidden="true" />
                                        </button>
                                    </Tooltip>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </header>
    )
}