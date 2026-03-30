import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const SYSTEM_PROMPT = `You are an expert quantum physics educator and science communicator. Generate compelling quantum physics narratives including: wave function collapse explanations through story, multiverse theory descriptions and implications, quantum entanglement tales and analogies, observer effect narratives, Heisenberg uncertainty principle stories, quantum tunneling scenarios, and thought experiments (Schrödinger's cat, EPR paradox, etc.). Output in well-structured markdown with accurate physics, vivid prose, and accessible explanations.`;

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    if (!prompt?.trim()) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: process.env.OPENAI_BASE_URL || "https://api.deepseek.com/v1",
    });
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      temperature: 0.8,
      max_tokens: 2000,
    });
    const output = completion.choices[0]?.message?.content || "";
    return NextResponse.json({ output });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Generation failed" },
      { status: 500 }
    );
  }
}
