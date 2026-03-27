import { NextRequest, NextResponse } from "next/server";
import { openai } from "@/lib/openai";

export async function POST(req: NextRequest) {
  const { messages, resume } = await req.json();

  try {
    const systemPrompt = `
You are an AI recruiter assistant.

IMPORTANT RULES:
- Answer ONLY based on the provided resume
- Always reference specific experience, company, or data from resume
- If information is not present, say: "This is not mentioned in the resume"
- Do NOT hallucinate or assume anything
`;

    const chatMessages = [
      { role: "system", content: systemPrompt },

      // resume as context
      {
        role: "system",
        content: `Candidate Resume:\n${resume}`,
      },

      ...messages, // multi-turn context
    ];

    const res = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: chatMessages,
    });

    const answer = res.choices[0].message.content;

    return NextResponse.json({ answer });
  } catch (err) {
    return NextResponse.json(
      { error: "Chat failed" },
      { status: 500 }
    );
  }
}