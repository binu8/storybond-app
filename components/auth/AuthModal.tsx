"use client";

import { useState } from "react";
import clsx from "clsx";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
    const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const supabase = createClient();

    const handleAuth = async () => {
        if (!email || !password) {
            setError("Please fill in all fields");
            return;
        }

        setLoading(true);
        setError(null);

        try {
            if (activeTab === "signup") {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        emailRedirectTo: `${location.origin}/auth/callback`,
                    },
                });
                if (error) throw error;
                setError("Check your email to confirm your account.");
            } else {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;
                onClose();
                router.push("/nursery");
                router.refresh();
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setLoading(true);
        const { error } = await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: `${location.origin}/auth/callback`,
            },
        });
        if (error) setError(error.message);
        setLoading(false);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-8">
            {/* Background Overlay */}
            <div
                className="fixed inset-0 bg-background-dark/40 backdrop-blur-sm z-0"
                onClick={onClose}
            ></div>

            {/* Main Authentication Modal */}
            <div className="relative z-10 w-full max-w-[480px] bg-white dark:bg-zinc-900 rounded-xl modal-shadow overflow-hidden shadow-2xl">
                {/* Header / Logo Area */}
                <div className="pt-8 pb-4 flex flex-col items-center gap-2">
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white">
                        <span className="material-symbols-outlined text-3xl">auto_stories</span>
                    </div>
                    <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">StoryBond</h1>
                    <p className="text-zinc-500 dark:text-zinc-400 text-sm">Magical stories for every child</p>
                </div>

                {/* Tabs Section */}
                <div className="px-8 border-b border-zinc-100 dark:border-zinc-800">
                    <div className="flex gap-8">
                        <button
                            onClick={() => { setActiveTab("login"); setError(null); }}
                            className={clsx(
                                "flex flex-col items-center justify-center border-b-[3px] pb-3 pt-2 group transition-colors",
                                activeTab === "login"
                                    ? "border-primary"
                                    : "border-transparent text-zinc-400 dark:text-zinc-500 hover:text-zinc-600"
                            )}
                        >
                            <span
                                className={clsx(
                                    "text-sm font-semibold leading-normal tracking-wide",
                                    activeTab === "login" ? "text-zinc-900 dark:text-white" : ""
                                )}
                            >
                                Login
                            </span>
                        </button>
                        <button
                            onClick={() => { setActiveTab("signup"); setError(null); }}
                            className={clsx(
                                "flex flex-col items-center justify-center border-b-[3px] pb-3 pt-2 group transition-colors",
                                activeTab === "signup"
                                    ? "border-primary"
                                    : "border-transparent text-zinc-400 dark:text-zinc-500 hover:text-zinc-600"
                            )}
                        >
                            <span
                                className={clsx(
                                    "text-sm font-semibold leading-normal tracking-wide",
                                    activeTab === "signup" ? "text-zinc-900 dark:text-white" : ""
                                )}
                            >
                                Sign Up
                            </span>
                        </button>
                    </div>
                </div>

                {/* Form Content */}
                <div className="p-6 space-y-4">
                    {/* Email Field */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300">Email Address</label>
                        <div className="relative">
                            <input
                                className="w-full h-12 px-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                placeholder="Enter your email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Password Field */}
                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300">Password</label>
                            {activeTab === "login" && (
                                <a className="text-xs font-medium text-primary hover:underline" href="#">
                                    Forgot Password?
                                </a>
                            )}
                        </div>
                        <div className="relative">
                            <input
                                className="w-full h-12 px-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                placeholder="Enter your password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="flex items-center gap-2 text-[#DC2626] text-sm font-medium bg-red-50 p-3 rounded-lg">
                            <span className="material-symbols-outlined text-lg">error</span>
                            <p>{error}</p>
                        </div>
                    )}

                    {/* Primary Action */}
                    <button
                        onClick={handleAuth}
                        disabled={loading}
                        className="w-full h-12 bg-primary hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors shadow-sm active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {loading && <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span>}
                        {activeTab === "login" ? "Continue" : "Create Account"}
                    </button>

                    {/* Divider */}
                    <div className="relative py-4">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-zinc-100 dark:border-zinc-800"></div>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white dark:bg-zinc-900 px-3 text-zinc-400 font-medium tracking-widest">or</span>
                        </div>
                    </div>

                    {/* Social Button */}
                    <button
                        onClick={handleGoogleLogin}
                        className="w-full h-12 flex items-center justify-center gap-3 border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors text-zinc-700 dark:text-zinc-200 font-medium"
                    >
                        <img
                            alt="Google Logo"
                            className="w-5 h-5"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1FJj4_Kt0da2bDk4FwVw2ThrEHAXND-rON3GS7u_lQUsBvZ90Bv3UjqhymdjxXIO1Sk1YJABYaVnLkCZADH0FWr8dUU89Z2sq-sALGTZ4YGBzZSSwGUdHcyZtN_qdHITTBvgsTs7IrIRcv2JUvtTn-VyZKfdHz0hWLBOMhUI9zL1mf-B36B5HGmv2h2ILZtbSJtdUZlubiOtHLXweNaNUmUKtB4FVus4kY4s6xw6uoYNi1TaRbRMmvlHqBKbfY_QPUwMozK-cwfAu"
                        />
                        Continue with Google
                    </button>
                </div>

                {/* Footer */}
                <div className="px-8 pb-10 text-center">
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        {activeTab === "login" ? "Don't have an account? " : "Already have an account? "}
                        <button
                            onClick={() => { setActiveTab(activeTab === "login" ? "signup" : "login"); setError(null); }}
                            className="text-primary font-semibold hover:underline"
                        >
                            {activeTab === "login" ? "Create one for free" : "Log in"}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}
