import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { emergencyType, description } =
      await req.json();

    const prompt = `
You are a professional emergency first-aid assistant.

Emergency Type:
${emergencyType}

Description:
${description}

Return ONLY valid JSON.

{
  "homeTreatment": [
    "step 1",
    "step 2"
  ],

  "remoteTreatment": [
    "step 1",
    "step 2"
  ],

  "urgencyLevel": "",

  "medicalWindow": "",

  "reason": ""
}

Rules:

1. Home treatment must use common household items.

2. Remote treatment must assume no medical kit is available.

3. Never recommend unsafe remedies.

4. Never recommend mud, dirty soil, unknown plants, urine, ash or dangerous treatments.

5. urgencyLevel must be:
LOW
MODERATE
HIGH
CRITICAL

6. medicalWindow should state how long the person can safely wait before professional medical care is needed.

7. reason should explain the medical risk.

Return JSON only.
`;

    const completion =
      await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.2,
      });

    const text =
  completion.choices[0].message.content || "{}";

console.log(text);

const cleanedText = text
  .replace(/```json/g, "")
  .replace(/```/g, "")
  .trim();

const data = JSON.parse(cleanedText);

    

    return NextResponse.json({
      homeTreatment:
        data.homeTreatment || [],

      remoteTreatment:
        data.remoteTreatment || [],

      safeDelayTime:
        data.medicalWindow || "Unknown",

      urgencyLevel:
        data.urgencyLevel || "Unknown",

      reason:
        data.reason || "",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed",
      },
      {
        status: 500,
      }
    );
  }
}