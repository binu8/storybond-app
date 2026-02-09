"use client";

import { useState } from "react";
import clsx from "clsx";

interface ChildCreationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onChildCreated: (child: any) => void;
}

export function ChildCreationModal({ isOpen, onClose, onChildCreated }: ChildCreationModalProps) {
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("");
    const [interests, setInterests] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const res = await fetch("/api/children", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name,
                    age,
                    gender,
                    interests: interests.split(",").map((i) => i.trim()).filter(Boolean)
                })
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || "Failed to create child profile");
            }

            const newChild = await res.json();
            onChildCreated(newChild);
            onClose();
            // Reset form
            setName("");
            setAge("");
            setGender("");
            setInterests("");
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
            <div className="relative z-10 w-full max-w-md bg-white dark:bg-[#2d1e15] rounded-xl p-6 shadow-2xl">
                <h2 className="text-2xl font-bold mb-4 text-[#1c130d] dark:text-white">Add New Profile</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-gray-300">Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full rounded-lg border border-primary/20 bg-background-light dark:bg-[#1c130d] px-4 py-2 text-[#1c130d] dark:text-white focus:border-primary outline-none"
                            placeholder="Child's Name"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-gray-300">Age</label>
                        <input
                            type="number"
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            className="w-full rounded-lg border border-primary/20 bg-background-light dark:bg-[#1c130d] px-4 py-2 text-[#1c130d] dark:text-white focus:border-primary outline-none"
                            placeholder="Age"
                            min="1"
                            max="12"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-gray-300">Interests (comma separated)</label>
                        <input
                            type="text"
                            value={interests}
                            onChange={(e) => setInterests(e.target.value)}
                            className="w-full rounded-lg border border-primary/20 bg-background-light dark:bg-[#1c130d] px-4 py-2 text-[#1c130d] dark:text-white focus:border-primary outline-none"
                            placeholder="dinosaurs, space, fairies..."
                        />
                    </div>

                    {error && <p className="text-red-500 text-sm">{error}</p>}

                    <div className="flex justify-end gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-gray-500 hover:text-gray-700 dark:text-gray-400"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50"
                        >
                            {loading ? "Creating..." : "Add Child"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
