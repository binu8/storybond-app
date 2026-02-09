"use client";

import Link from "next/link";

export function KeepsakeSuccess() {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background-dark/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
            {/* Success Modal Container */}
            <div className="relative w-full max-w-[560px] bg-white dark:bg-[#2d1e14] rounded-xl shadow-2xl overflow-hidden flex flex-col items-center">
                {/* Celebration Header / Illustration Area */}
                <div className="relative w-full h-56 bg-gradient-to-b from-primary/10 to-transparent flex items-center justify-center overflow-hidden">
                    {/* Decorative Elements (Confetti-like shapes) */}
                    <div className="absolute top-10 left-10 text-primary/40 rotate-12">
                        <span className="material-symbols-outlined text-4xl">celebration</span>
                    </div>
                    <div className="absolute top-20 right-12 text-primary/30 -rotate-12">
                        <span className="material-symbols-outlined text-3xl">star</span>
                    </div>
                    <div className="absolute bottom-10 left-1/4 text-primary/20">
                        <span className="material-symbols-outlined text-2xl">favorite</span>
                    </div>
                    {/* Main Illustration Placeholder */}
                    <div className="z-10 flex flex-col items-center">
                        <div className="w-40 h-40 bg-white dark:bg-background-dark rounded-full flex items-center justify-center shadow-lg border-4 border-primary/20">
                            <span className="material-symbols-outlined text-primary text-7xl">local_shipping</span>
                        </div>
                    </div>
                    {/* Subtle Burst Pattern */}
                    <div
                        className="absolute inset-0 opacity-5 pointer-events-none"
                        style={{
                            backgroundImage: "radial-gradient(circle at center, #f97415 1px, transparent 1px)",
                            backgroundSize: "20px 20px"
                        }}
                    ></div>
                </div>

                {/* Content Section */}
                <div className="px-8 pb-8 pt-6 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-green-600 mb-4">
                        <span className="material-symbols-outlined text-3xl">check_circle</span>
                    </div>
                    <h1 className="text-[#1c130d] dark:text-white text-[32px] font-bold leading-tight tracking-tight px-4 mb-3">
                        Your Keepsake is on its way!
                    </h1>
                    <p className="text-[#1c130d]/70 dark:text-white/70 text-lg font-medium leading-relaxed px-6 mb-6">
                        We are crafting your story into a physical treasure. It will be arriving at your doorstep soon.
                    </p>
                    <div className="flex flex-col gap-4 w-full max-w-sm mx-auto">
                        {/* Primary Action */}
                        <Link href="/nursery" className="w-full">
                            <button className="w-full flex cursor-pointer items-center justify-center rounded-full h-12 px-8 bg-primary text-white text-base font-bold leading-normal tracking-wide shadow-lg shadow-primary/30 transition-transform active:scale-95">
                                <span className="truncate">Back to Library</span>
                            </button>
                        </Link>
                        {/* Secondary Action / Info */}
                        <button className="w-full flex cursor-pointer items-center justify-center rounded-full h-12 px-8 bg-transparent text-[#1c130d] dark:text-white text-sm font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                            <span className="material-symbols-outlined mr-2 text-xl">receipt_long</span>
                            <span>View Order Details</span>
                        </button>
                    </div>
                </div>

                {/* Bottom Accent Line */}
                <div className="w-full h-1.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20"></div>
            </div>

            {/* Floating Badge (decorative) */}
            <div className="absolute bottom-8 right-8 flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-primary/10">
                <span className="material-symbols-outlined text-primary text-sm">auto_awesome</span>
                <span className="text-xs font-bold text-[#1c130d]">Premium Craftsmanship</span>
            </div>
        </div>
    );
}
