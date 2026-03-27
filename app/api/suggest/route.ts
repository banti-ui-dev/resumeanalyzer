import { NextRequest, NextResponse } from "next/server";
import { openai } from "@/lib/openai";

export async function POST(req: NextRequest) {
  const { text } = await req.json();

  try {
    const prompt = `
You are a recruiter assistant.

Based ONLY on the resume below, generate 4 smart and specific questions a recruiter would ask.

Rules:
- Questions must be based strictly on resume content
- Do not make assumptions
- Focus on experience, gaps, strengths, leadership

Resume:
${text}

Return JSON array only.
`;

    const res = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const content = res.choices[0].message.content || "[]";

    // parse safely
    let questions: string[] = [];
    try {
      questions = JSON.parse(content);
    } catch {
      questions = content.split("\n").filter(Boolean);
    }

    return NextResponse.json({ questions });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to generate suggestions" },
      { status: 500 }
    );
  }
}