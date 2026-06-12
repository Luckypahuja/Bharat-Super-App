import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const {
      source,
      destination,
      transport,
      days,
      people,
    } = await req.json();

    const prompt = `
You are an expert travel planner.

Source: ${source}
Destination: ${destination}
Transport: ${transport}
Days: ${days}
People: ${people}

Return ONLY valid JSON.

{
  "distance": "",
  "travelTime": "",
  "routeSuggestion": "",
  "travelCost": "",
  "weather": "",
  "clothing": "",
  "foodCost": "",
  "hotelCost": "",
  "totalCost": "",

  "touristPlaces": [],
  "adventureActivities": [],
  "famousFoods": [],

  "vehicleRental": "",
  "fuelPrice": "",

  "essentials": [],
  "safetyTips": [],
  "localEmergencyNumbers": [],
  "travellerReviews": []
}

Rules:

1. Return JSON only.
2. No markdown.
3. No explanation outside JSON.
4. Use realistic estimates.
5. touristPlaces minimum 5 places.
6. adventureActivities minimum 5 activities.
7. famousFoods minimum 5 foods.
8. vehicleRental should contain average bike and car rental cost per day.
9. fuelPrice should contain average petrol price per litre.
10. essentials should contain minimum 5 important travel items.
11. safetyTips should contain minimum 5 travel safety tips.
12. localEmergencyNumbers should contain police, ambulance and tourist helpline.
13. travellerReviews should contain minimum 3 short reviews.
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
      completion.choices[0].message.content || "{}";

    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    let data;

    try {
      data = JSON.parse(text);
    } catch {
      data = {
        distance: "Not Available",
        travelTime: "Not Available",
        routeSuggestion: "Not Available",
        travelCost: "Not Available",
        weather: "Not Available",
        clothing: "Not Available",
        foodCost: "Not Available",
        hotelCost: "Not Available",
        totalCost: "Not Available",

        touristPlaces: [],
        adventureActivities: [],
        famousFoods: [],

        vehicleRental: "Not Available",
        fuelPrice: "Not Available",

        essentials: [],
        safetyTips: [],
        localEmergencyNumbers: [],
        travellerReviews: [],
      };
    }

    return NextResponse.json(data);

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        distance: "Error",
        travelTime: "Error",
        routeSuggestion: "Error",
        travelCost: "Error",
        weather: "Error",
        clothing: "Error",
        foodCost: "Error",
        hotelCost: "Error",
        totalCost: "Error",

        touristPlaces: [],
        adventureActivities: [],
        famousFoods: [],

        vehicleRental: "Error",
        fuelPrice: "Error",

        essentials: [],
        safetyTips: [],
        localEmergencyNumbers: [],
        travellerReviews: [],
      },
      {
        status: 500,
      }
    );
  }
}