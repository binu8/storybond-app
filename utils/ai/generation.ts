import OpenAI from 'openai';

export interface GenerateStoryParams {
    prompt: string;
    childName: string;
    childAge: string;
    language: string;
}

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function generateStory(params: GenerateStoryParams): Promise<string> {
    console.log(`[OpenAI] Generating story for ${params.childName} (${params.childAge}) in ${params.language}`);

    try {
        const completion = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                {
                    role: "system",
                    content: `You are a professional children's book author. Write a creative, engaging story for a ${params.childAge}-year-old child named ${params.childName}.
          
          Guidelines:
          - Language: ${params.language}
          - Tone: Whimsical, adventurous, and safe.
          - Structure: Use clear paragraphs.
          - Length: approximately 300-500 words.
          - Formatting: Do not use Markdown (bold, italic) unless necessary for emphasis. Just plain text with double newlines for paragraphs.
          - Do not include "Title:" at the start, just the story content.`
                },
                {
                    role: "user",
                    content: `Write a story about: ${params.prompt}`
                }
            ],
            temperature: 0.7,
        });

        const content = completion.choices[0].message.content || "Once upon a time...";
        return content;

    } catch (error) {
        console.error("OpenAI API Error:", error);
        throw new Error("Failed to generate story content.");
    }
}
