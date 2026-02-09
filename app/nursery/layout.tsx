import { DashboardNavbar } from "@/components/layout/DashboardNavbar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen font-display text-[#1F2937] dark:text-gray-100 flex flex-col">
            <DashboardNavbar />
            {children}
        </div>
    );
}
