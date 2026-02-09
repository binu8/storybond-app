"use client";

import { useState } from "react";

interface KeepsakePreviewProps {
    onConfirm: () => void;
    onBack: () => void;
}

export function KeepsakePreview({ onConfirm, onBack }: KeepsakePreviewProps) {
    const [keepsakeType, setKeepsakeType] = useState("Storybook");

    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark font-display text-[#1c130d] dark:text-white transition-colors duration-300">
            <div className="layout-container flex h-full grow flex-col">
                {/* Main Content Container */}
                <div className="px-4 md:px-20 lg:px-40 flex flex-1 justify-center py-5">
                    <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
                        {/* Header with Logo and Banner */}
                        <header className="flex flex-col gap-4 mb-4">
                            <div className="flex items-center justify-between whitespace-nowrap px-2 py-3">
                                <div className="flex items-center gap-3 text-[#1c130d] dark:text-white">
                                    <div className="size-8 text-primary">
                                        <span className="material-symbols-outlined text-3xl">auto_stories</span>
                                    </div>
                                    <h1 className="text-xl font-bold leading-tight tracking-tight">StoryBond</h1>
                                </div>
                                <button
                                    onClick={onBack}
                                    className="flex items-center gap-2 text-sm font-semibold text-primary/80 hover:text-primary transition-colors"
                                >
                                    <span className="material-symbols-outlined text-lg">arrow_back</span>
                                    Back to story
                                </button>
                            </div>
                            {/* Demo Mode Banner */}
                            <div className="flex items-center justify-between bg-primary/10 border border-primary/20 rounded-full px-6 py-2.5">
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-primary text-[20px]">info</span>
                                    <span className="text-primary text-sm font-bold tracking-wide">Demo Mode: No payment required</span>
                                </div>
                                <button className="flex items-center justify-center rounded-full hover:bg-primary/10 p-1 transition-colors">
                                    <span className="material-symbols-outlined text-primary text-[20px]">close</span>
                                </button>
                            </div>
                        </header>

                        {/* Product Preview Stage */}
                        <div className="@container">
                            <div className="relative aspect-[16/10] w-full bg-cream-soft dark:bg-white/5 rounded-xl border border-[#f4ece6] dark:border-white/10 flex items-center justify-center p-6 overflow-hidden shadow-sm">
                                <div className="w-full h-full max-w-[600px] flex items-center justify-center drop-shadow-2xl">
                                    <img
                                        alt="Storybook Mockup"
                                        className="max-w-full max-h-full object-contain"
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJ-w_Vza3Nfw362PZU1grrOH7tq4oB9Yxu20qiaZnjWON5B1qEhauQkhTwR37i5PIgzvRndQ-pjhIlxfblDotHbuQZ8sg3Onao4Pj0aylLHkfqmnfbmke7WuQ8jRNgviX2IrB_i5D-nGr0_orFMMp1zbr-k0RWkgiTWeWEu4_F6FQNrd6Y0LLIB5z0bnTcqzaQaelrtOtgxk3TiDepknqxA6UQw79xVkRFm23ECbRqAy6ljhFjK_1Gr_2AA3XlQuZhGOcnXwgdsBJK"
                                    />
                                </div>
                                {/* Subtle lighting effect */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/20 pointer-events-none"></div>
                            </div>
                        </div>

                        {/* Segmented Selector */}
                        <div className="flex justify-center px-4 py-6">
                            <div className="flex h-12 w-full max-w-md items-center justify-center rounded-full bg-primary/5 dark:bg-white/5 border border-primary/10 p-1.5 gap-1">
                                {['Storybook', 'Poster', 'Mug'].map((type) => (
                                    <label key={type} className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-full px-4 transition-all text-sm font-bold ${keepsakeType === type
                                        ? "bg-white text-primary shadow-sm"
                                        : "text-primary/60 dark:text-white/60 hover:bg-primary/5"
                                        }`}>
                                        <span className="truncate">{type}</span>
                                        <input
                                            checked={keepsakeType === type}
                                            onChange={() => setKeepsakeType(type)}
                                            className="hidden"
                                            name="keepsake-type"
                                            type="radio"
                                            value={type}
                                        />
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Product Details */}
                        <div className="flex flex-col items-center text-center max-w-2xl mx-auto space-y-4 px-4">
                            <h2 className="text-[#1c130d] dark:text-white tracking-tight text-3xl font-bold leading-tight">
                                The Adventure of Leo: {keepsakeType}
                            </h2>
                            <p className="text-[#1c130d]/80 dark:text-white/70 text-lg font-normal leading-relaxed">
                                {keepsakeType === 'Storybook' && "A beautiful 8x8 premium hardcover book featuring 24 full-color pages of your unique story. Printed on high-quality archival paper to last a lifetime."}
                                {keepsakeType === 'Poster' && "A stunning 18x24 poster featuring the hero artwork of your story. Printed on matte archival paper."}
                                {keepsakeType === 'Mug' && "A 11oz ceramic mug with the cover art of your story. Dishwasher and microwave safe."}
                            </p>
                        </div>

                        {/* CTA Section */}
                        <div className="mt-8 mb-12 flex flex-col items-center gap-4">
                            <button
                                onClick={onConfirm}
                                className="flex min-w-[320px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-8 bg-primary text-white text-lg font-bold shadow-lg shadow-primary/25 hover:bg-primary/90 hover:scale-[1.02] transition-all active:scale-95"
                            >
                                Confirm Keepsake
                            </button>
                            <p className="text-xs font-medium text-[#1c130d]/40 dark:text-white/40 flex items-center gap-1">
                                <span className="material-symbols-outlined text-[14px]">verified</span>
                                Satisfaction Guaranteed: 100% money back if you don't love it
                            </p>
                        </div>

                        {/* Footer Details */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-t border-[#f4ece6] dark:border-white/10">
                            <div className="flex flex-col items-center text-center p-4">
                                <span className="material-symbols-outlined text-primary mb-2 text-3xl">local_shipping</span>
                                <h4 className="font-bold text-sm">Free Global Shipping</h4>
                                <p className="text-xs text-[#1c130d]/60 dark:text-white/60">Delivered to your door in 7-10 days</p>
                            </div>
                            <div className="flex flex-col items-center text-center p-4">
                                <span className="material-symbols-outlined text-primary mb-2 text-3xl">eco</span>
                                <h4 className="font-bold text-sm">Eco-Friendly Materials</h4>
                                <p className="text-xs text-[#1c130d]/60 dark:text-white/60">Recycled paper and soy-based inks</p>
                            </div>
                            <div className="flex flex-col items-center text-center p-4">
                                <span className="material-symbols-outlined text-primary mb-2 text-3xl">auto_awesome</span>
                                <h4 className="font-bold text-sm">Premium Quality</h4>
                                <p className="text-xs text-[#1c130d]/60 dark:text-white/60">Professionally bound and finished</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
