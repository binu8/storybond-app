"use client";

import Link from 'next/link';

export function DashboardNavbar() {
    return (
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-primary/10 bg-white dark:bg-background-dark/50 px-6 md:px-20 py-4 sticky top-0 z-50 backdrop-blur-sm">
            <div className="flex items-center gap-12">
                <div className="flex items-center gap-3 text-primary">
                    <div className="size-8 flex items-center justify-center bg-primary/10 rounded-lg">
                        <span className="material-symbols-outlined text-primary">auto_stories</span>
                    </div>
                    <h2 className="text-[#1c130d] dark:text-white text-xl font-bold leading-tight tracking-tight">StoryBond</h2>
                </div>
                <nav className="hidden md:flex items-center gap-8">
                    <Link href="/nursery" className="text-primary text-sm font-semibold border-b-2 border-primary pb-1">
                        Library
                    </Link>
                    <Link href="#" className="text-[#6B7280] dark:text-gray-400 text-sm font-medium hover:text-primary transition-colors">
                        Profile
                    </Link>
                    <Link href="#" className="text-[#6B7280] dark:text-gray-400 text-sm font-medium hover:text-primary transition-colors">
                        Settings
                    </Link>
                </nav>
            </div>
            <div className="flex flex-1 justify-end gap-6 items-center">
                <label className="hidden lg:flex flex-col min-w-40 h-10 max-w-64">
                    <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
                        <div className="text-[#9e6b47] flex border-none bg-primary/5 items-center justify-center pl-4 rounded-l-lg">
                            <span className="material-symbols-outlined text-gray-400">search</span>
                        </div>
                        <input
                            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#1c130d] focus:outline-0 focus:ring-0 border-none bg-primary/5 focus:border-none h-full placeholder:text-gray-400 px-4 rounded-l-none border-l-0 pl-2 text-sm font-normal"
                            placeholder="Search stories..."
                        />
                    </div>
                </label>
                <div className="flex items-center gap-3">
                    <div
                        className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary/20"
                        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA9kdzL6ppzaQp1WQAsmaoLsAU_AcFBGEy490tbiDrBwF6lDaU22m7xyLeWLhnC_FInjlykRZtthTe1h5BXfG7xdv70urs6mjInttRvBVuWRcnLBgMKQn8XWC-dTnq_M_XuIXszD--aR7outENLVZbHigHGVk4H-dNKv3LxlwH9-FHlrAEmMySPOegNVKUnohIurOslGd3keAXQwtkO4bUfQ7idJCZPPT7liKvYv6HRCK2J4Yh2f0HBpLZn70rt51sD-vzr7sJUC0I4")' }}
                    ></div>
                </div>
            </div>
        </header>
    );
}
