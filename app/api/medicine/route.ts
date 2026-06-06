import { groq } from "@/lib/groq";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { age, symptoms } = await req.json();

    const prompt = `
You are a healthcare information assistant for Indian users.

User Age: ${age}

Symptoms:
${symptoms}

IMPORTANT RULES:

- Do NOT diagnose with certainty.
- Do NOT prescribe antibiotics.
- Do NOT prescribe prescription medicines.
- Suggest only common OTC medicines when appropriate.
- Mention when a doctor consultation may be needed.
- Prefer Indian foods and Indian household remedies.
- Keep responses concise.
- Return ONLY valid JSON.
- No markdown.
- No explanations outside JSON.

For Ayurvedic and Indian home remedies, consider:

- Ajwain
- Jeera
- Saunf
- Haldi
- Black Salt
- Lemon
- Ginger
- Kali Mirch
- Honey
- Jaggery

Only recommend remedies relevant to the symptoms.

Return exactly:

{
  "condition":"",
  "childMedicines":[],
  "adultMedicines":[],
  "foodsToEat":[],
  "foodsToAvoid":[],
  "homeRemedies":[],
  "ayurvedicRemedies":[],
  "riskLevel":"",
  "doctorNeeded":""
}
`;

    const completion =
      await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        temperature: 0.2,
        response_format: {
          type: "json_object",
        },
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      });

    const text =
      completion.choices[0].message.content || "{}";

    const data = JSON.parse(text);

    return NextResponse.json(data);

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to generate health guidance",
      },
      {
        status: 500,
      }
    );
  }
}