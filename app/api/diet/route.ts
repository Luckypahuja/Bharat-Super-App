import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const {
      age,
      gender,
      height,
      weight,
      goal,
      budget,
      dietType,
      activityLevel,
      allergies,
      medicalConditions,
    } = await req.json();

    const bmi =
      Number(weight) /
      Math.pow(Number(height) / 100, 2);

    let bmiCategory = "";

    if (bmi < 18.5) {
      bmiCategory = "Underweight";
    } else if (bmi < 25) {
      bmiCategory = "Normal";
    } else if (bmi < 30) {
      bmiCategory = "Overweight";
    } else {
      bmiCategory = "Obese";
    }

    const waterIntake = (
      Number(weight) * 35 / 1000
    ).toFixed(1);

    const prompt = `
You are an expert Indian Dietitian and Nutrition Planner.

Generate a personalized diet plan.

User Details:

Age: ${age}
Gender: ${gender}
Height: ${height} cm
Weight: ${weight} kg

Goal: ${goal}

Budget Per Day: ₹${budget}

Diet Type: ${dietType}

Activity Level: ${activityLevel}

Allergies:
${allergies?.length ? allergies.join(", ") : "None"}

Medical Conditions:
${medicalConditions?.length
  ? medicalConditions.join(", ")
  : "None"}

Important Rules:

1. Use Indian foods only.
2. Respect allergies strictly.
3. Respect medical conditions.
4. Keep daily cost within budget.
5. Mention calories and protein.
6. Generate grocery list.
7. Give realistic recommendations.

Return ONLY valid JSON.

{
  "dailyCalories": "",
  "dailyProtein": "",
  "dailyCarbs": "",
  "dailyFat": "",

  "breakfast": "",
  "lunch": "",
  "dinner": "",
  "snacks": "",

  "weeklyGroceryList": "",
  "estimatedWeeklyCost": "",

  "nutritionSummary": "",
  "healthTips": "",
  "aiRecommendation": ""
}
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

    let text =
      completion.choices?.[0]?.message?.content || "{}";

    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    let aiData;

    try {
      aiData = JSON.parse(text);
    } catch {
      aiData = {
        dailyCalories: "N/A",
        dailyProtein: "N/A",
        dailyCarbs: "N/A",
        dailyFat: "N/A",

        breakfast: "N/A",
        lunch: "N/A",
        dinner: "N/A",
        snacks: "N/A",

        weeklyGroceryList: "N/A",
        estimatedWeeklyCost: "N/A",

        nutritionSummary: "N/A",
        healthTips: "N/A",
        aiRecommendation: "N/A",
      };
    }

    return NextResponse.json({
      bmi: bmi.toFixed(1),
      bmiCategory,
      waterIntake: `${waterIntake} Liters / Day`,
      ...aiData,
    });

  } catch (error) {
    console.error("Diet API Error:", error);

    return NextResponse.json(
      {
        error: "Failed to generate diet plan",
      },
      {
        status: 500,
      }
    );
  }
}