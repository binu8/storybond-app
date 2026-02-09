"use client";

import { useEffect, useState } from "react";

export function StoryCreationProgress() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 1;
            });
        }, 50); // 5 seconds roughly to 100%

        return () => clearInterval(interval);
    }, []);

    return (
        <main className="relative min-h-[calc(100vh-64px)] overflow-hidden">
            {/* Deactivated Background Content (Form Preview - Dimmed) */}
            <div className="px-10 md:px-20 py-10 opacity-40 pointer-events-none select-none filter blur-sm">
                <div className="max-w-[1000px] mx-auto grid grid-cols-12 gap-10">
                    {/* Putting dummy content here to match the background look */}
                    <div className="col-span-12 h-96 bg-gray-100 rounded-xl"></div>
                </div>
            </div>

            {/* Centered Loading Overlay */}
            <div className="absolute inset-0 z-50 flex items-center justify-center px-4 bg-white/70 backdrop-blur-sm">
                <div className="w-full max-w-[520px] bg-white rounded-3xl shadow-2xl border border-primary/10 p-10 text-center flex flex-col items-center">
                    {/* Animated Icon Container */}
                    <div className="relative mb-8">
                        <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
                        <div className="relative size-20 bg-primary text-white rounded-2xl flex items-center justify-center shadow-lg transform rotate-3">
                            <span className="material-symbols-outlined text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                        </div>
                    </div>
                    <h2 className="text-2xl font-bold text-[#1c130d] mb-2 tracking-tight">Crafting your unique adventure...</h2>
                    <p className="text-[#9e6b47] text-base mb-10">Generating your magical story with AI illustrations</p>

                    {/* Progress Component */}
                    <div className="w-full mb-8">
                        <div className="flex justify-between items-end mb-3">
                            <span className="text-sm font-bold text-[#1c130d]">Progress</span>
                            <span className="text-2xl font-black text-primary tracking-tight">{progress}%</span>
                        </div>
                        <div className="h-4 w-full bg-[#f4ece6] rounded-full overflow-hidden border border-[#e9d9ce]">
                            <div className="h-full bg-primary rounded-full transition-all duration-300 ease-out" style={{ width: `${progress}%` }}></div>
                        </div>
                    </div>

                    {/* Step Updates */}
                    <div className="w-full space-y-4 mb-8">
                        <div className={`flex items-center gap-3 ${progress > 30 ? 'text-green-600' : 'text-[#1c130d]'}`}>
                            {progress > 30 ? (
                                <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                            ) : (
                                <div className="size-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                            )}
                            <span className="text-sm font-medium">Characters and plot structured</span>
                        </div>
                        <div className={`flex items-center gap-3 ${progress > 60 ? 'text-green-600' : 'text-[#1c130d]'}`}>
                            {progress > 60 ? (
                                <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                            ) : progress > 30 ? (
                                <div className="size-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                                <span className="material-symbols-outlined text-[20px] text-gray-300">circle</span>
                            )}
                            <span className="text-sm font-medium">Chapter outlines drafted</span>
                        </div>
                        <div className={`flex items-center gap-3 ${progress > 90 ? 'text-green-600' : 'text-[#1c130d]'}`}>
                            {progress > 90 ? (
                                <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                            ) : progress > 60 ? (
                                <div className="size-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                                <span className="material-symbols-outlined text-[20px] text-gray-300">circle</span>
                            )}
                            <span className="text-sm font-medium">Finalizing illustrations and text...</span>
                        </div>
                    </div>

                    {/* Footer Info */}
                    <div className="pt-6 border-t border-[#f4ece6] w-full flex items-center justify-center gap-2 text-[#9e6b47]">
                        <span className="material-symbols-outlined text-[18px]">schedule</span>
                        <span className="text-sm font-medium">Estimated time remaining: {Math.max(0, 5 - Math.floor(progress / 20))} seconds</span>
                    </div>
                </div>
            </div>

            {/* Background Decorative Elements */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
                <div className="absolute -top-[10%] -left-[5%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[5%] right-[2%] w-[30%] h-[30%] bg-green-500/5 rounded-full blur-[100px]"></div>
            </div>
        </main>
    );
}
