export function EmptyState() {
    return (
        <div className="flex-grow flex items-center justify-center py-24 px-6">
            <div className="max-w-2xl w-full flex flex-col items-center text-center">
                {/* Illustration Container */}
                <div className="relative w-full max-w-sm aspect-square mb-8 flex items-center justify-center">
                    {/* Abstract Soft Background Circles */}
                    <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute size-64 bg-primary/10 rounded-full blur-2xl"></div>
                    {/* Minimalist Book Illustration */}
                    <div className="relative z-10 bg-white p-8 rounded-2xl shadow-xl shadow-primary/5 border border-primary/10">
                        <div className="w-48 h-64 bg-primary/5 rounded-lg border-2 border-dashed border-primary/20 flex flex-col items-center justify-center gap-4">
                            <span className="material-symbols-outlined text-6xl text-primary/30">add_circle</span>
                            <div className="w-32 h-2 bg-primary/10 rounded-full"></div>
                            <div className="w-24 h-2 bg-primary/10 rounded-full"></div>
                            <div className="w-28 h-2 bg-primary/10 rounded-full"></div>
                        </div>
                    </div>
                    {/* Floating Sparkles Icons */}
                    <div className="absolute top-10 right-10 text-primary opacity-40">
                        <span className="material-symbols-outlined text-4xl">auto_awesome</span>
                    </div>
                    <div className="absolute bottom-10 left-10 text-primary opacity-40">
                        <span className="material-symbols-outlined text-3xl">auto_awesome</span>
                    </div>
                </div>

                {/* Typography Content */}
                <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mb-3">No stories yet. Create your first one.</h2>
                <p className="text-lg text-[#1F2937]/60 mb-10 max-w-md">
                    Begin your journey by crafting a magical tale for your child. Your library is waiting for its first adventure.
                </p>

                {/* Primary Call to Action */}
                <button className="group flex items-center gap-3 bg-primary hover:bg-[#e86a13] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/20 transition-all active:scale-95">
                    <span className="material-symbols-outlined font-bold">add</span>
                    <span>Create New Story</span>
                </button>

                {/* Quick Tips Link */}
                <button className="mt-8 text-sm font-medium text-primary/70 hover:text-primary flex items-center gap-2 transition-colors">
                    <span className="material-symbols-outlined text-base">help</span>
                    Need inspiration? Check our story prompts
                </button>
            </div>
        </div>
    );
}
