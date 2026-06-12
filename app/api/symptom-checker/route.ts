import { groq } from "@/lib/groq";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { age, symptoms, duration } =
      await req.json();

    const prompt = `
You are a medical information assistant.

Age: ${age}

Symptoms:
${symptoms}

Duration:
${duration}

Rules:
- Never diagnose with certainty.
- Return possible diseases only.
- Use real-world medical knowledge.
- Mention confidence level.
- Mention warning signs.
- Return ONLY valid JSON.



Format:

If symptoms are mild, set homeTreatmentPossible=true.

If symptoms suggest a serious condition, set homeTreatmentPossible=false.

Provide practical advice suitable for Indian users.

Hydration tips must include approximate water intake.

Hygiene tips should include infection prevention advice when relevant.

Foods should be specific foods, not general categories.
{
  "possibleDiseases": [
    {
      "name": "",
      "confidence": "",
      "reason": ""
    }
  ],

  "warningSigns": [],

  "doctorNeeded": "",

  "homeTreatmentPossible": true,

  "homeTreatmentReason": "",

  "foodsToEat": [],

  "foodsToAvoid": [],

  "hydrationTips": [],

  "hygieneTips": [],

  "homeCare": [],

  "recoveryTime": ""
}
  
`;


    const completion =
      await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        temperature: 0.2,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      });

   const text =
  completion.choices[0].message.content || "{}";

const cleanedText = text
  .replace(/```json/g, "")
  .replace(/```/g, "")
  .trim();

const data = JSON.parse(cleanedText);

return NextResponse.json(data);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed" },
      { status: 500 }
    );
  }
}