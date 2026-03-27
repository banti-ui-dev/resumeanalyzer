export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import { extractTextFromPDF } from "@/lib/pdf";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      throw new Error("No file uploaded");
    }

    const buffer = await file.arrayBuffer();

    const text = await extractTextFromPDF(buffer);

    return NextResponse.json({ text });

  } catch (error: any) {
    console.error("PDF ERROR:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}