import { createClient } from '@/utils/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data, error } = await supabase
        .from('stories')
        .select('*')
        .order('created_at', { ascending: false })

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data)
}

export async function POST(request: Request) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    // Guest mode enabled for testing
    if (!user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()

    let story: any;

    if (user) {
        // 1. Create the initial story record
        const { data: dbStory, error } = await supabase
            .from('stories')
            .insert({
                ...body,
                user_id: user.id,
                child_id: body.child_id // Ensure child_id is saved
            })
            .select()
            .single()

        if (error) {
            return NextResponse.json({ error: error.message }, { status: 500 })
        }
        story = dbStory;
    }

    // 2. Trigger AI Generation
    // Dynamic import to avoid loading AI libs unnecessarily if not needed
    const { generateStory } = await import('@/utils/ai/generation');

    try {
        const generatedContent = await generateStory({
            prompt: body.content,
            childName: body.child_name,
            childAge: body.child_age,
            language: body.language
        });

        // 3. Update the story with generated content
        const { error: updateError } = await supabase
            .from('stories')
            .update({
                content: generatedContent,
                status: 'complete'
            })
            .eq('id', story.id)

        if (updateError) {
            console.error("Failed to update story with AI content:", updateError);
        }

        // Optimistically update the returned object so the UI gets the content immediately
        story.content = generatedContent;
        story.status = 'complete';

    } catch (err) {
        // Safe error logging
        const errorMessage = err instanceof Error ? err.message : 'Unknown error';
        console.error("AI Generation failed:", errorMessage);

        console.error("AI Generation failed:", errorMessage);

        await supabase.from('stories').update({ status: 'error' }).eq('id', story.id);
        story.status = 'error';
    }

    return NextResponse.json(story)
}
