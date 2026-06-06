// import { NextResponse } from "next/server";
// import { openai } from "@/lib/openai";

// export async function POST(req: Request) {
//   try {
//     const { idea } = await req.json();

//     const prompt = `
// You are Bharat Product Manager AI.

// Analyze this startup idea:

// ${idea}

// Rules:

// - Do not use markdown.
// - Do not use # symbols.
// - Do not use ** symbols.
// - Use section names followed by →
// - Use simple business language.
// - Assume missing details automatically.
// - Generate realistic estimates.
// - Make the report look professional.

// Generate:

// Executive Summary →

// Business Overview →

// Problem Being Solved →

// Target Audience →

// Market Analysis →

// Market Size →

// Competitors →

// Revenue Model →

// Startup Cost →

// Revenue Projection →
// Year 1
// Year 2
// Year 3

// Profit Projection →
// Year 1
// Year 2
// Year 3

// Risk Analysis →

// Advantages →

// Disadvantages →

// Success Probability →

// Investor Score →

// Final Verdict →
// `;

//     const completion = await openai.chat.completions.create({
//       model: "openrouter/auto",
//       max_tokens: 4000,
//       messages: [
//         {
//           role: "system",
//           content:
//             "You are an expert startup consultant, product manager, investor analyst, and business strategist.",
//         },
//         {
//           role: "user",
//           content: prompt,
//         },
//       ],
//     });

//     return NextResponse.json({
//       result: completion.choices[0].message.content,
//     });
//   } catch (error) {
//     console.error(error);

//     return NextResponse.json({
//       result: String(error),
//     });
//   }
// }

import { tvly } from "@/lib/tavily";
import { NextResponse } from "next/server";
import { openai } from "@/lib/openai";

export async function POST(req: Request) {
  try {
    const { idea } = await req.json();
    const research = await tvly.search(
  `${idea} market size competitors industry growth CAGR`
);

    const prompt = `
You are Bharat Product Manager AI.

// Analyze this startup idea:

// ${idea}

// Rules:

// - Do not use markdown.
// - Do not use # symbols.
// - Do not use ** symbols.
// - Use section names followed by →
// - Use simple business language.
// - Generate realistic estimates.
// - Make the report professional.

Analyze this startup idea:

${idea}

Real Market Research Data:

${JSON.stringify(research.results)}

Use this research while generating the report.

Do not invent competitors if competitors are available in the research.

Do not invent market size if market size is available in the research.


Generate these sections:

Executive Summary →

Business Overview →

Problem Being Solved →

Target Audience →

Market Analysis →

Market Size →

Competitors →

Revenue Model →

Startup Cost →

Revenue Projection →

Profit Projection →

Risk Analysis →

Advantages →

Disadvantages →

Success Probability →

Investor Score →

Final Verdict →

AFTER THE REPORT OUTPUT THIS EXACT FORMAT:

DATA:
{
  "startupCost": 1500000,
  "successProbability": 65,

  "businessGrowth": [
    { "year": "Year 1", "value": 100 },
    { "year": "Year 2", "value": 350 },
    { "year": "Year 3", "value": 900 }
  ],

  "marketPerformance": [
    { "year": "Year 1", "value": 5 },
    { "year": "Year 2", "value": 12 },
    { "year": "Year 3", "value": 22 }
  ],

  "marketShare": [
    { "name": "Leader 1", "value": 45 },
    { "name": "Leader 2", "value": 25 },
    { "name": "Leader 3", "value": 15 },
    { "name": "Others", "value": 15 }
  ],

  "revenueProfit": [
    {
      "year": "Year 1",
      "revenue": 40,
      "profit": -15
    },
    {
      "year": "Year 2",
      "revenue": 180,
      "profit": 20
    },
    {
      "year": "Year 3",
      "revenue": 550,
      "profit": 140
    }
  ],

  "salesRevenueProfit": [
    {
      "year": "Year 1",
      "sales": 35,
      "revenue": 40,
      "profit": -15
    },
    {
      "year": "Year 2",
      "sales": 160,
      "revenue": 180,
      "profit": 20
    },
    {
      "year": "Year 3",
      "sales": 500,
      "revenue": 550,
      "profit": 140
    }
  ]
}
`;

    const completion = await openai.chat.completions.create({
      model: "openrouter/auto",
      max_tokens: 4000,
      messages: [
        {
          role: "system",
          content:
            "You are an expert startup consultant, investor analyst, product manager, and business strategist.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const content =
      completion.choices[0].message.content || "";

    const parts = content.split("DATA:");

    const report =
      parts[0]?.trim() || "";

    let chartData = {};

    try {
      if (parts[1]) {
        chartData = JSON.parse(parts[1].trim());
      }
    } catch (err) {
      console.error("JSON Parse Error:", err);
    }

    return NextResponse.json({
      report,
      chartData,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json({
      report: "Error generating report",
      chartData: {},
    });
  }
}