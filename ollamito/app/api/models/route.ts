import { NextRequest } from "next/server";

export const runtime = "edge";

export async function POST(request: NextRequest) {
  try {
    const { ollamaUrl } = await request.json();
    const baseUrl = ollamaUrl || "http://localhost:11434";

    const response = await fetch(`${baseUrl}/api/tags`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      return new Response(
        JSON.stringify({ error: "Failed to fetch models from Ollama" }),
        { status: response.status, headers: { "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    return new Response(JSON.stringify(data), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Cannot connect to Ollama";
    return new Response(JSON.stringify({ error: message, models: [] }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
