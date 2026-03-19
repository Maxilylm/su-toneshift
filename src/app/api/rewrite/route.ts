import { NextRequest, NextResponse } from "next/server";

const TONES = [
  "Professional & Corporate",
  "Casual & Friendly",
  "Academic & Scholarly",
  "Persuasive & Sales",
  "Empathetic & Supportive",
  "Gen-Z & Internet",
] as const;

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();

    if (!text || typeof text !== "string" || text.trim().length === 0) {
      return NextResponse.json(
        { error: "Please provide text to rewrite." },
        { status: 400 }
      );
    }

    if (text.length > 5000) {
      return NextResponse.json(
        { error: "Text must be under 5000 characters." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Server misconfigured: missing API key." },
        { status: 500 }
      );
    }

    const systemPrompt = `You are a tone rewriting assistant. Given user text, rewrite it in exactly 6 different tones. Return ONLY valid JSON with no markdown formatting, no code fences, no extra text. The JSON must have these exact keys:

{
  "professional": "rewritten text in Professional & Corporate tone",
  "casual": "rewritten text in Casual & Friendly tone",
  "academic": "rewritten text in Academic & Scholarly tone",
  "persuasive": "rewritten text in Persuasive & Sales tone",
  "empathetic": "rewritten text in Empathetic & Supportive tone",
  "genz": "rewritten text in Gen-Z & Internet tone"
}

Rules:
- Preserve the original meaning and key information
- Each rewrite should be roughly the same length as the original
- Make each tone distinctly different
- Return ONLY the JSON object, nothing else`;

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: text },
          ],
          temperature: 0.7,
          max_tokens: 4096,
          response_format: { type: "json_object" },
        }),
      }
    );

    if (!response.ok) {
      const err = await response.text();
      console.error("Groq API error:", err);
      return NextResponse.json(
        { error: "AI service error. Please try again." },
        { status: 502 }
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { error: "No response from AI." },
        { status: 502 }
      );
    }

    const rewrites = JSON.parse(content);

    return NextResponse.json({ rewrites });
  } catch (error) {
    console.error("Rewrite error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
