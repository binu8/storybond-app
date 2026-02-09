"use client";

import Link from "next/link";
import { Story } from "@/components/dashboard/StoryCard"; // Import Story type if possible or define locally

// Extended Story interface for Reader if needed, or Reuse
export interface StoryData {
    id: string;
    title: string;
    content?: string;
    cover_image_url?: string;
    status: string;
}

interface StoryReaderProps {
    viewState?: "active" | "loading" | "error";
    story?: StoryData | null;
    onPreviewGift: () => void;
    onRetry?: () => void;
    onBack?: () => void;
}

export function StoryReader({ viewState = "active", story, onPreviewGift, onRetry, onBack }: StoryReaderProps) {
    // ERROR STATE
    if (viewState === "error") {
        return (
            <div className="relative flex h-screen w-full flex-col overflow-hidden font-display bg-background-light dark:bg-background-dark text-[#1c130d] dark:text-[#fcfaf8]">
                {/* Minimal Top Navigation */}
                <header className="flex items-center justify-between px-8 py-6 w-full absolute top-0 left-0">
                    <div className="flex items-center gap-3">
                        <div className="text-primary">
                            <span className="material-symbols-outlined text-3xl">auto_stories</span>
                        </div>
                        <h2 className="text-[#1c130d] dark:text-[#fcfaf8] text-xl font-bold tracking-tight">StoryBond</h2>
                    </div>
                    <Link href="/nursery">
                        <button className="flex items-center justify-center p-2 rounded-full hover:bg-primary/10 transition-colors">
                            <span className="material-symbols-outlined text-[#1c130d] dark:text-[#fcfaf8]">close</span>
                        </button>
                    </Link>
                </header>

                {/* Centered Error Content */}
                <main className="flex-1 flex items-center justify-center px-6">
                    <div className="max-w-[520px] w-full flex flex-col items-center text-center">
                        {/* Whimsical Illustration Area */}
                        <div className="mb-10 relative">
                            <div className="w-64 h-64 bg-primary/5 dark:bg-primary/10 rounded-full flex items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-primary/40 text-[120px]">auto_stories</span>
                                </div>
                                <div className="relative z-10 flex flex-col items-center">
                                    <div className="w-32 h-40 bg-white dark:bg-[#32241a] rounded-lg shadow-sm flex flex-col items-center justify-center gap-2 border border-primary/10">
                                        <span className="material-symbols-outlined text-primary/60 text-5xl">search</span>
                                        <div className="w-12 h-1 bg-primary/20 rounded-full"></div>
                                        <div className="w-8 h-1 bg-primary/10 rounded-full"></div>
                                    </div>
                                    <div className="absolute -right-4 top-1/4 animate-bounce">
                                        <span className="material-symbols-outlined text-primary text-3xl">question_mark</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Typography */}
                        <div className="space-y-4 mb-10">
                            <h1 className="text-[#1c130d] dark:text-[#fcfaf8] text-3xl font-bold tracking-tight">
                                We couldn't load your story
                            </h1>
                            <p className="text-[#4B5563] dark:text-[#a19288] text-lg leading-relaxed max-w-[420px] mx-auto">
                                Sometimes even the best stories need a second start. Please check your internet connection and try again.
                            </p>
                        </div>
                        {/* Action Buttons */}
                        <div className="flex flex-col items-center gap-4 w-full sm:w-auto">
                            <button
                                onClick={onRetry}
                                className="bg-primary hover:bg-primary/90 text-white font-bold py-4 px-12 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center gap-2 min-w-[200px] justify-center"
                            >
                                <span className="material-symbols-outlined">refresh</span>
                                <span>Retry</span>
                            </button>
                            <Link href="/nursery">
                                <button className="text-[#1c130d] dark:text-[#fcfaf8] font-semibold py-3 px-8 rounded-xl hover:bg-primary/5 transition-all text-sm uppercase tracking-widest">
                                    Return to Library
                                </button>
                            </Link>
                        </div>
                    </div>
                </main>
            </div>
        );
    }

    // LOADING STATE
    if (viewState === "loading") {
        return (
            <div className="bg-background-light dark:bg-background-dark font-display text-[#1c130d] selection:bg-primary/30 overflow-hidden h-screen flex flex-col">
                <style jsx global>{`
            @keyframes shimmer {
                0% { opacity: 0.5; }
                50% { opacity: 1; }
                100% { opacity: 0.5; }
            }
            .animate-shimmer {
                animation: shimmer 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
            }
            .skeleton-gradient {
                background: linear-gradient(135deg, #fce7d5 0%, #f97415 50%, #fed7aa 100%);
                filter: blur(40px);
                opacity: 0.3;
            }
          `}</style>
                <div className="fixed top-0 left-0 w-full h-1 bg-primary/10 z-50">
                    <div className="h-full bg-primary w-1/3 transition-all duration-500 animate-[pulse_2s_infinite]"></div>
                </div>

                <header className="flex items-center justify-between px-10 py-6 shrink-0 z-40">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                            <span className="material-symbols-outlined text-primary text-xl">book_5</span>
                        </div>
                        <span className="font-black text-xl tracking-tight text-primary">StoryBond</span>
                    </div>
                </header>

                <main className="flex flex-1 overflow-hidden">
                    {/* Left Column Skeleton */}
                    <div className="hidden lg:flex w-[45%] items-center justify-center p-8 lg:p-12">
                        <div className="relative w-full aspect-[4/5] bg-primary/5 rounded-2xl overflow-hidden flex items-center justify-center shadow-xl shadow-primary/5">
                            <div className="absolute inset-0 skeleton-gradient animate-shimmer"></div>
                            <div className="relative z-10 flex flex-col items-center gap-4">
                                <span className="material-symbols-outlined text-primary/20 text-7xl">image</span>
                            </div>
                        </div>
                    </div>
                    <div className="hidden lg:block w-[1px] bg-primary/10 h-[80%] my-auto"></div>

                    {/* Right Column / Main Content Skeleton */}
                    <div className="flex-1 overflow-y-auto px-8 lg:px-20 py-12">
                        <div className="max-w-2xl mx-auto">
                            <div className="mb-12">
                                <div className="h-10 w-4/5 bg-gray-200 dark:bg-primary/10 rounded-lg animate-shimmer mb-4"></div>
                                <div className="h-10 w-2/3 bg-gray-200 dark:bg-primary/10 rounded-lg animate-shimmer"></div>
                            </div>
                            {/* Paragraph Skeletons */}
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="space-y-3 pt-4">
                                    <div className="h-4 w-full bg-gray-200/60 dark:bg-primary/5 rounded animate-shimmer"></div>
                                    <div className="h-4 w-[95%] bg-gray-200/60 dark:bg-primary/5 rounded animate-shimmer"></div>
                                    <div className="h-4 w-[98%] bg-gray-200/60 dark:bg-primary/5 rounded animate-shimmer"></div>
                                    <div className={`h-4 w-[${Math.floor(Math.random() * 40 + 40)}%] bg-gray-200/60 dark:bg-primary/5 rounded animate-shimmer`}></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </main>
            </div>
        );
    }

    // ACTIVE STATE
    if (!story) {
        // Fallback if active state but no story data provided
        return null;
    }

    const paragraphs = story.content ? story.content.split("\n\n") : ["Once upon a time..."];
    const coverImage = story.cover_image_url || "https://lh3.googleusercontent.com/aida-public/AB6AXuBgJxTNJHe5LGahp0JPu7O7_2NrI67u9l25ICbMgjWj8FS3Q3dmYRXY68aPuCAUwgpVJOaREPGrduZLXTMKAmys_iwygR_lpIjLQ8PgFTtg3LqV-pry61mjiVo4QKOk8Dn3azrODZH5WRpF5GHM1uRHoTUkeHM6R0odma6fLfqh8kMMh4RHcPDAUzOhe0Ds5WJqgPscrjfaXayW1VfNquMocA0VfKtMH8WqAvT3ElJuTp9XNnAmoXlIqo4C-Q_kOngeUSra47RjG1r";

    return (
        <div className="relative flex flex-col w-full overflow-x-hidden min-h-screen bg-background-light dark:bg-background-dark font-display text-[#1c130d] dark:text-[#fcfaf8] selection:bg-primary/30">
            {/* 21:9 Hero Image Spanning Width */}
            <div className="w-full aspect-[21/9] overflow-hidden bg-[#e5e7eb] dark:bg-[#3d2b20]">
                {coverImage !== "loading" && (
                    <div
                        className="w-full h-full bg-center bg-no-repeat bg-cover"
                        style={{ backgroundImage: `url("${coverImage}")` }}
                    ></div>
                )}
            </div>

            {/* Main Content Area */}
            <main className="flex flex-col items-center px-6 py-10 md:py-16">
                {/* Content Column restricted to ~700px */}
                <div className="w-full max-w-[700px] flex flex-col">
                    {/* Story Title */}
                    <h1 className="text-[#1c130d] dark:text-white tracking-tight text-[32px] font-semibold leading-tight text-center mb-8">
                        {story.title}
                    </h1>

                    {/* Story Text */}
                    <div className="space-y-6 text-[18px] font-normal leading-relaxed text-[#2d241e] dark:text-[#e0d6cf]">
                        {paragraphs.map((para, idx) => (
                            <p key={idx}>{para}</p>
                        ))}
                    </div>

                    {/* Spacer for sticky bar */}
                    <div className="h-24"></div>
                </div>
            </main>

            {/* Sticky Bottom Utility Bar */}
            <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-8 pointer-events-none">
                <div className="max-w-[700px] mx-auto w-full pointer-events-auto">
                    <div className="bg-white/80 dark:bg-[#2d241e]/90 backdrop-blur-md border border-primary/10 shadow-xl rounded-xl flex items-center justify-between p-4 px-6">
                        {/* Feedback Icons */}
                        <div className="flex items-center gap-4">
                            <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-primary/10 transition-colors btn-hover text-[#5e4b3c] dark:text-[#c4b7ad]" title="Like this story">
                                <span className="material-symbols-outlined">thumb_up</span>
                            </button>
                            <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-primary/10 transition-colors btn-hover text-[#5e4b3c] dark:text-[#c4b7ad]" title="Dislike this story">
                                <span className="material-symbols-outlined">thumb_down</span>
                            </button>
                        </div>
                        {/* Primary Action Button */}
                        <button
                            onClick={onPreviewGift}
                            className="bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-8 rounded-lg transition-all shadow-md hover:shadow-lg active:scale-95 flex items-center gap-2"
                        >
                            Preview Gift
                            <span className="material-symbols-outlined !text-[20px]">card_giftcard</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

