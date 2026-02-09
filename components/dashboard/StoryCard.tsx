export interface Story {
    id: string;
    title: string;
    for: string;
    age: string;
    language: string;
    coverImage: string;
}

interface StoryCardProps {
    story: Story;
}

export function StoryCard({ story }: StoryCardProps) {
    return (
        <div className="group bg-white dark:bg-[#2d1e14] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 border border-primary/5 cursor-pointer">
            <div className="aspect-video w-full bg-gray-100 overflow-hidden relative">
                <div
                    className="w-full h-full bg-center bg-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url("${story.coverImage}")` }}
                ></div>
            </div>
            <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                    <h2 className="text-[24px] font-semibold text-[#1F2937] dark:text-white leading-tight">{story.title}</h2>
                </div>
                <p className="text-[18px] text-[#6B7280] dark:text-gray-400 mb-4">For {story.for}, {story.age} years old</p>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                    {story.language}
                </span>
            </div>
        </div>
    );
}
