import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const {
      product,
      city,
      userType,
      sellerMode,
    } = await req.json();

    const prompt = `
You are an Indian Market Intelligence Expert.

Product: ${product}
Region/City: ${city}
User Type: ${userType}
Seller Mode: ${sellerMode}

Return ONLY valid JSON.

{
  "currentPrice": "",
  "pricePrediction": "",
  "buyOrWait": "",
  "demandLevel": "",
  "cheapestMarket": "",
  "priceTrend": "",
  "aiRecommendation": "",

  "lowestWholesalePrice": "",
  "highestWholesalePrice": "",
  "averageWholesalePrice": "",
  "bestWholesaleMarket": "",

  "highestMarketPrice": "",
  "lowestMarketPrice": "",
  "averageMarketPrice": "",

  "retailPrice": "",
  "profitMargin": "",
  "demandForecast": "",
  "recommendedStock": "",
  "bestCityToSell": "",
  "competitorAnalysis": "",
  "sellerRecommendation": ""
}

Rules:

BUYER:
- Show current retail market price.
- Suggest cheapest market.
- Predict future prices.
- Recommend buy now or wait.
- Show demand level and trend.

SELLER + MARKET_SELLING:
- Show highest market selling price.
- Show lowest market selling price.
- Show average market selling price.
- Show expected retail selling price.
- Show profit margin.
- Show demand forecast.
- Suggest best city to sell.
- Provide competitor analysis.

SELLER + WHOLESALE_BUYING:
- Show lowest wholesale buying price.
- Show highest wholesale buying price.
- Show average wholesale buying price.
- Show best wholesale market.
- Show expected profit margin.
- Recommend stock quantity.

Use realistic Indian market estimates.
Return JSON only.
`;

    const completion = await groq.chat.completions.create({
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

    try {
      const data = JSON.parse(text);
      return NextResponse.json(data);
    } catch (parseError) {
      console.error("JSON Parse Error:", parseError);
      console.error("AI Response:", text);

      return NextResponse.json({
        currentPrice: "N/A",
        pricePrediction: "N/A",
        buyOrWait: "N/A",
        demandLevel: "N/A",
        cheapestMarket: "N/A",
        priceTrend: "N/A",
        aiRecommendation: "N/A",

        lowestWholesalePrice: "N/A",
        highestWholesalePrice: "N/A",
        averageWholesalePrice: "N/A",
        bestWholesaleMarket: "N/A",

        highestMarketPrice: "N/A",
        lowestMarketPrice: "N/A",
        averageMarketPrice: "N/A",

        retailPrice: "N/A",
        profitMargin: "N/A",
        demandForecast: "N/A",
        recommendedStock: "N/A",
        bestCityToSell: "N/A",
        competitorAnalysis: "N/A",
        sellerRecommendation: "N/A",
      });
    }
  } catch (error) {
    console.error("Market API Error:", error);

    return NextResponse.json(
      {
        error: "Failed to generate market analysis",
      },
      {
        status: 500,
      }
    );
  }
}