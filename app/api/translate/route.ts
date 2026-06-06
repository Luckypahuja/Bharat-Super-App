import { NextResponse } from "next/server";
import { openai } from "@/lib/openai";

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    const completion =
      await openai.chat.completions.create({
        model: "openrouter/auto",
        messages: [
          {
            role: "system",
            content:
              "Translate any language to simple English. Return only English text.",
          },
          {
            role: "user",
            content: text,
          },
        ],
      });

    return NextResponse.json({
      english:
        completion.choices[0].message.content,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json({
      english: "",
    });
  }
}