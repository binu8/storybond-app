"use client";

import Link from 'next/link';
import { useState } from 'react';
import { AuthModal } from '../auth/AuthModal';

export function LandingNavbar() {
    const [isAuthOpen, setIsAuthOpen] = useState(false);

    return (
        <>
            <nav className="fixed top-0 w-full z-50 bg-background-light/80 backdrop-blur-md border-b border-primary/5">
                <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="bg-primary p-1.5 rounded-lg flex items-center justify-center">
                            <span className="material-symbols-outlined text-white text-xl">book_5</span>
                        </div>
                        <span className="text-xl font-bold tracking-tight text-neutral-dark">StoryBond</span>
                    </div>
                    <div className="flex items-center gap-8">
                        <Link href="#" className="hidden md:block text-sm font-medium text-neutral-muted hover:text-primary transition-colors">
                            How it works
                        </Link>
                        <Link href="#" className="hidden md:block text-sm font-medium text-neutral-muted hover:text-primary transition-colors">
                            Pricing
                        </Link>
                        <button
                            onClick={() => setIsAuthOpen(true)}
                            className="flex min-w-[100px] cursor-pointer items-center justify-center rounded-lg h-10 px-5 border border-primary/20 text-neutral-dark text-sm font-semibold hover:bg-primary/5 transition-all"
                        >
                            Login
                        </button>
                    </div>
                </div>
            </nav>
            <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
        </>
    );
}

