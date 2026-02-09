"use client";

import { useState, useEffect } from "react";
import { ChildCreationModal } from "./ChildCreationModal";

interface StoryCreationFormProps {
    onSubmit: (data: any) => void;
}

interface Child {
    id: string;
    name: string;
    age: number;
}

export function StoryCreationForm({ onSubmit }: StoryCreationFormProps) {
    const [children, setChildren] = useState<Child[]>([]);
    const [selectedChildId, setSelectedChildId] = useState("");
    const [prompt, setPrompt] = useState("");
    const [language, setLanguage] = useState("English");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isLoadingChildren, setIsLoadingChildren] = useState(true);

    useEffect(() => {
        fetchChildren();
    }, []);

    const fetchChildren = async () => {
        try {
            const res = await fetch("/api/children");
            if (res.ok) {
                const data = await res.json();
                setChildren(data);
                // Auto-select first child if none selected
                if (data.length > 0 && !selectedChildId) {
                    setSelectedChildId(data[0].id);
                }
            }
        } catch (error) {
            console.error("Failed to fetch children", error);
        } finally {
            setIsLoadingChildren(false);
        }
    };

    const handleChildCreated = (newChild: Child) => {
        setChildren([newChild, ...children]);
        setSelectedChildId(newChild.id);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const child = children.find(c => c.id === selectedChildId);
        if (child && prompt) {
            onSubmit({
                childId: child.id,
                childName: child.name,
                childAge: child.age.toString(), // API expects string age currently
                prompt,
                language
            });
        }
    };

    // Find currently selected child for display purposes
    const currentChild = children.find(c => c.id === selectedChildId);

    return (
        <main className="flex flex-col items-center px-6 py-8 md:py-12">
            <ChildCreationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onChildCreated={handleChildCreated}
            />

            {/* Header Text Section */}
            <div className="max-w-[640px] w-full mb-6 text-center">
                <h1 className="text-[#1c130d] dark:text-white text-[32px] font-black leading-tight tracking-[-0.033em] mb-3">Create a Story</h1>
                <p className="text-primary/70 dark:text-primary/50 text-lg font-normal leading-normal">Configure the details below to generate a unique magical adventure.</p>
            </div>
            {/* Central Form Card Component */}
            <div className="max-w-[640px] w-full bg-white dark:bg-[#2d1e15] rounded-xl shadow-lg border border-primary/5 p-6 md:p-8">
                <div className="space-y-6">
                    {/* Child Selection Section */}
                    <section>
                        <div className="flex items-center justify-between mb-3">
                            <label className="text-[#1c130d] dark:text-white text-[18px] font-semibold leading-normal">
                                Who is this story for?
                            </label>
                            <button
                                onClick={() => setIsModalOpen(true)}
                                type="button"
                                className="flex items-center gap-1.5 text-primary text-sm font-bold hover:underline transition-all"
                            >
                                <span className="material-symbols-outlined text-[18px]">add_circle</span>
                                Add New Child
                            </button>
                        </div>
                        <div className="relative">
                            <select
                                value={selectedChildId}
                                onChange={(e) => setSelectedChildId(e.target.value)}
                                className="w-full rounded-lg border border-primary/20 bg-background-light dark:bg-[#1c130d] px-4 py-4 text-[18px] text-[#1c130d] dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all appearance-none"
                                style={{
                                    backgroundImage: "url(https://lh3.googleusercontent.com/aida-public/AB6AXuC-zo7CPeqJaY-_IN62xYL10MLA2V2oOJx7jaa2oa0jL-J4Yr4YoOq4gTFj8l0fVK-s9WZS-8_MOdSOlnkGAz68bo9PnnNg-WNjB7vOZRngST463ErBeVw4I--nBEFC0Chf6699SIZAAjr3bb2V9b5WgSVmyl9iWWNLIRXVy32A4PErdawKLu0eEdPAL-4WWvCOZnKsW6KN6Ajc7NOHpvKSVAAzztfkpwncxEi3NEKpeew64TBxGPrDrZoNAQeQikKX-Oyf6Z17iG-U)",
                                    backgroundPosition: "right 0.75rem center",
                                    backgroundRepeat: "no-repeat",
                                    backgroundSize: "1.5em 1.5em"
                                }}
                                disabled={isLoadingChildren}
                            >
                                <option value="" disabled>
                                    {isLoadingChildren ? "Loading profiles..." : "Select a child"}
                                </option>
                                {children.map((child) => (
                                    <option key={child.id} value={child.id}>
                                        {child.name} ({child.age} years old)
                                    </option>
                                ))}
                            </select>
                        </div>
                    </section>
                    {/* Prompt Section */}
                    <section>
                        <div className="flex items-center gap-2 mb-3">
                            <label className="text-[#1c130d] dark:text-white text-[24px] font-bold leading-tight">
                                Tell us about the adventure
                            </label>
                        </div>
                        <p className="text-primary/60 dark:text-primary/40 text-sm mb-4">What should happen in the story?</p>
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            className="w-full min-h-[180px] rounded-xl border border-primary/20 bg-background-light dark:bg-[#1c130d] p-5 text-[18px] text-[#1c130d] dark:text-white placeholder:text-primary/30 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
                            placeholder="e.g., A brave knight who loves broccoli discovers a dragon who can only breathe bubbles..."
                        ></textarea>
                        <div className="mt-2 flex justify-end">
                            <span className="text-primary/40 text-xs font-medium uppercase tracking-wider">{prompt.length} / 500 characters</span>
                        </div>
                    </section>
                    {/* Language Selector Toggle Component */}
                    <section>
                        <label className="block text-[#1c130d] dark:text-white text-[18px] font-semibold mb-4">
                            Language
                        </label>
                        <div className="grid grid-cols-3 gap-3">
                            {['English', 'Spanish', 'French'].map((lang) => (
                                <button
                                    key={lang}
                                    onClick={() => setLanguage(lang)}
                                    className={`flex items-center justify-center gap-2 py-3 px-4 rounded-lg transition-all ${language === lang
                                        ? "bg-primary text-white font-bold ring-2 ring-primary ring-offset-2"
                                        : "bg-background-light dark:bg-[#1c130d] border border-primary/10 text-primary/70 font-medium hover:border-primary/40"
                                        }`}
                                    type="button"
                                >
                                    <span>{lang}</span>
                                    {language === lang && <span className="material-symbols-outlined text-sm">check_circle</span>}
                                </button>
                            ))}
                        </div>
                    </section>
                    {/* Footer Section with Primary CTA */}
                    <div className="pt-6 relative group">
                        {/* Validation Tooltip */}
                        {(!selectedChildId || !prompt) && (
                            <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-background-dark text-white text-[12px] py-1 px-3 rounded pointer-events-none whitespace-nowrap">
                                Please select a child and describe an adventure first
                            </div>
                        )}
                        {/* Submit Button */}
                        <button
                            onClick={handleSubmit}
                            disabled={!selectedChildId || !prompt}
                            className={`w-full h-14 text-xl rounded-xl flex items-center justify-center gap-3 transition-all font-bold ${!selectedChildId || !prompt
                                ? "bg-gray-300 dark:bg-gray-700 cursor-not-allowed text-gray-500 dark:text-gray-400"
                                : "bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20 active:scale-[0.98]"
                                }`}
                        >
                            <span>Generate Story</span>
                            <span className="material-symbols-outlined">auto_fix_high</span>
                        </button>
                    </div>
                </div>
            </div>
            {/* Design Variant Note */}
            <p className="mt-8 text-primary/30 text-xs font-medium uppercase tracking-[0.2em]">StoryBond Creator · Variant 1 of 3</p>

            {/* Background Decorative Element */}
            <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]"></div>
            </div>
        </main>
    );
}
