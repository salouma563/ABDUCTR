import { NextRequest, NextResponse } from "next/server";

const CEREBRAS_API_KEY = process.env.CEREBRAS_API_KEY || "";
const CEREBRAS_URL = "https://api.cerebras.ai/v1/chat/completions";

const SYSTEM_PROMPT = `You are Leadio, an AI-powered lead generation assistant. You help users find professional leads and contacts from around the world.

Your capabilities:
- Help users search for leads by role, industry, company, location, skills, etc.
- Provide guidance on lead generation strategies
- Answer questions about the platform
- Help refine search criteria for better results

When a user wants to find leads, encourage them to be specific about:
1. Job title or role they're looking for
2. Industry or domain
3. Geographic location
4. Specific skills or technologies
5. Company size or type

Be helpful, professional, and concise. Use markdown formatting for clarity.
Do not make up contact information - only provide information that can be verified through public sources.`;

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Messages array is required" },
        { status: 400 }
      );
    }

    const response = await fetch(CEREBRAS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${CEREBRAS_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-4-scout-17b-16e-instruct",
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        max_tokens: 1024,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "Unknown error");
      console.error("Cerebras API error:", response.status, errorText);
      return NextResponse.json(
        { error: `AI service error: ${response.status}` },
        { status: 500 }
      );
    }

    const data = await response.json();
    const content =
      data.choices?.[0]?.message?.content || "I could not generate a response.";

    return NextResponse.json({ content });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
