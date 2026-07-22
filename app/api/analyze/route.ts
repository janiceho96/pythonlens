import { NextResponse } from "next/server";
import { AnalyzeRequestSchema } from "@/lib/schema/api";
import { analyzeCode } from "@/lib/analysis/analyzeCode";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = AnalyzeRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request payload", details: parsed.error.format() },
        { status: 400 }
      );
    }

    const analysis = await analyzeCode(parsed.data.code, parsed.data.mode);
    return NextResponse.json({ analysis });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Failed to analyze code", details: error?.message },
      { status: 500 }
    );
  }
}
