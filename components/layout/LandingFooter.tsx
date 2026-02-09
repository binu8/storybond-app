import Link from 'next/link';

export function LandingFooter() {
    return (
        <footer className="py-20 bg-background-light border-t border-primary/5">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="flex flex-col md:flex-row justify-between items-center gap-12">
                    <div className="flex items-center gap-2">
                        <div className="bg-primary/10 p-1.5 rounded-lg flex items-center justify-center">
                            <span className="material-symbols-outlined text-primary text-xl">book_5</span>
                        </div>
                        <span className="text-xl font-bold tracking-tight text-neutral-dark">StoryBond</span>
                    </div>
                    <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
                        <Link href="#" className="text-sm font-medium text-neutral-muted hover:text-primary transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="#" className="text-sm font-medium text-neutral-muted hover:text-primary transition-colors">
                            Terms of Service
                        </Link>
                        <Link href="#" className="text-sm font-medium text-neutral-muted hover:text-primary transition-colors">
                            Contact Us
                        </Link>
                    </div>
                    <div className="flex gap-6">
                        <Link href="#" className="size-10 rounded-full border border-primary/10 flex items-center justify-center text-neutral-muted hover:text-primary hover:border-primary transition-all">
                            <span className="material-symbols-outlined text-xl">share</span>
                        </Link>
                        <Link href="#" className="size-10 rounded-full border border-primary/10 flex items-center justify-center text-neutral-muted hover:text-primary hover:border-primary transition-all">
                            <span className="material-symbols-outlined text-xl">camera</span>
                        </Link>
                    </div>
                </div>
                <div className="mt-16 text-center text-sm text-neutral-muted/60">
                    © 2024 StoryBond. All rights reserved. Crafted with care for the next generation.
                </div>
            </div>
        </footer>
    );
}
