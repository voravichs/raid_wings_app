"use client";

import Link from 'next/link';
import { navItems } from '@/util/navitems';

export default function HomePage() {

    return (
        <main className="flex flex-1 flex-col font-serif">
            <div className="text-center mt-8 px-8">
                <h1 className="text-3xl text-sky-dark sm:text-4xl">
                    A High-Flying Roguelite Raiding TTRPG
                </h1>
            </div>
            <div className="flex flex-1 flex-col items-center gap-12 px-6 pb-8 pt-12 text-center">
                <div
                    className="mt-auto grid w-full max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8"
                >
                    {navItems.map(({ label, href, icon: Icon }) => (
                        <div
                            key={href}
                        >
                            <Link
                                href={href}
                                className="flex h-full items-center justify-center gap-3 rounded-lg bg-linear-to-b from-sky-light to-sky px-5 py-5 text-xl font-bold text-white transition-transform duration-200 ease-out hover:-translate-y-1 focus-visible:-translate-y-1 active:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-dark"
                            >
                                <Icon className="size-6 shrink-0" aria-hidden="true" />
                                {label}
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}