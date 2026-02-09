"use client";

import { useEffect, useState } from "react";
import { StoryReader, StoryData } from "@/components/story/StoryReader";
import { KeepsakePreview } from "@/components/story/KeepsakePreview";
import { KeepsakeSuccess } from "@/components/story/KeepsakeSuccess";
import { useParams } from "next/navigation";

type PageState = "loading" | "error" | "reading" | "preview" | "success";

export default function StoryPage() {
    const [view, setView] = useState<PageState>("loading");
    const [story, setStory] = useState<StoryData | null>(null);
    const params = useParams();

    useEffect(() => {
        let timeoutId: NodeJS.Timeout;
        const fetchStory = async () => {
            try {
                let data;
                // Guest mode removed
                const res = await fetch(`/api/story/${params.id}`);
                if (res.ok) {
                    data = await res.json();
                } else {
                    throw new Error("Failed to fetch");
                }

                if (data) {
                    setStory(data);
                    if (data.status === "generating" || data.status === "draft") {
                        timeoutId = setTimeout(fetchStory, 3000);
                        setView("loading");
                    } else if (data.status === "error") {
                        setView("error");
                    } else {
                        setView("reading");
                    }
                } else {
                    setView("error");
                }
            } catch (e) {
                console.error(e);
                setView("error");
            }
        };

        if (params.id) {
            fetchStory();
        }

        return () => {
            if (timeoutId) clearTimeout(timeoutId);
        };
    }, [params.id]);

    if (view === "success") {
        return <KeepsakeSuccess />;
    }

    if (view === "preview") {
        return (
            <KeepsakePreview
                onConfirm={() => setView("success")}
                onBack={() => setView("reading")}
            />
        );
    }

    return (
        <StoryReader
            viewState={view === "loading" || view === "error" || view === "reading" ? (view as "loading" | "error" | "active") : "active"}
            story={story}
            onPreviewGift={() => setView("preview")}
            onRetry={() => setView("loading")} // Retry should trigger refetch actually
        />
    );
}
