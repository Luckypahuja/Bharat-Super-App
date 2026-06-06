import { NextResponse } from "next/server";
import { tvly } from "@/lib/tavily";

export async function GET() {
  try {
    const result = await tvly.search(
      "Student roommate finder market size"
    );

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({
      error: String(error),
    });
  }
}