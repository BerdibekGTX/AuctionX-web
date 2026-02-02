import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'mock-key',
});

export async function POST(req: Request) {
  try {
    const { image, description } = await req.json();

    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'mock-key') {
      // Mock response for demo purposes if no API key is provided
      // Simulate a small delay for "AI thinking"
      await new Promise((resolve) => setTimeout(resolve, 1500));

      return NextResponse.json({
        instruction: `A cinematic, hyper-realistic masterpiece showing ${description || 'the concept from the image'}. Focus on dramatic lighting, intricate details, and a professional color grade. 8k resolution, Unreal Engine 5 render style.`,
        recommended_model: "Midjourney v6",
        reason: "Midjourney v6 is currently the best at translating abstract sketches into high-fidelity, photorealistic art while maintaining the original composition's essence."
      });
    }

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are Loupe AI, an expert assistant for content creators. Your job is to translate vague ideas (images/sketches + descriptions) into precise, high-quality AI prompts for image/video generation tools like Midjourney, Stable Diffusion, Runway, or Pika. Your tone is clear, practical, and creator-friendly, avoiding technical jargon. Respond ONLY in strict JSON format with fields: instruction, recommended_model, reason."
        },
        {
          role: "user",
          content: [
            { type: "text", text: `Clarify this idea. User description: ${description || 'No description provided.'}` },
            {
              type: "image_url",
              image_url: {
                url: image, // base64 encoded image (e.g., data:image/jpeg;base64,...)
              },
            },
          ],
        },
      ],
      response_format: { type: "json_object" },
    });

    const content = response.choices[0].message.content;
    return NextResponse.json(JSON.parse(content || '{}'));
  } catch (error: unknown) {
    console.error('Error in clarify API:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({
      error: 'Failed to clarify idea',
      details: errorMessage
    }, { status: 500 });
  }
}
