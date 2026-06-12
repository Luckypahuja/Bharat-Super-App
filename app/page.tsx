// // "use client";

// // import { useState } from "react";
// // import Dashboard from "./components/Dashboard";

// // export default function Home() {
// //   const [idea, setIdea] = useState("");
// //   const [result, setResult] = useState("");
// //   const [loading, setLoading] = useState(false);

// //   async function generateIdea() {
// //     setLoading(true);

// //     try {
// //       const response = await fetch("/api/generate", {
// //         method: "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //         },
// //         body: JSON.stringify({ idea }),
// //       });

// //       const data = await response.json();

// //       setResult(data.result);
// //     } catch (error) {
// //       console.error(error);
// //       setResult("Something went wrong.");
// //     }

// //     setLoading(false);
// //   }

// //   return (
// //     <main className="min-h-screen bg-black text-white p-10">
// //       <div className="max-w-5xl mx-auto">

// //         <h1 className="text-5xl font-bold mb-6">
// //           Bharat Product Manager AI
// //         </h1>

// //         <textarea
// //           value={idea}
// //           onChange={(e) => setIdea(e.target.value)}
// //           placeholder="Describe your business idea..."
// //           className="w-full h-48 p-4 rounded-lg bg-zinc-900 border border-zinc-700"
// //         />

// //         <button
// //           onClick={generateIdea}
// //           className="mt-6 bg-blue-600 px-8 py-4 rounded-lg"
// //         >
// //           {loading ? "Generating..." : "Generate Report"}
// //         </button>

// //         {result && (
// //   <>
// //     <div className="mt-8 p-6 rounded-lg border border-zinc-700 whitespace-pre-wrap">
// //       {result}
// //     </div>

// //     <Dashboard />
// //   </>
// // )}

// //       </div>
// //     </main>
// //   );
// // }


// "use client";

// import { useState } from "react";
// import Dashboard from "./components/Dashboard";
// import MarketShareChart from "./components/MarketShareChart";
// import BusinessGrowthChart from "./components/BusinessGrowthChart";

// export default function Home() {
//   const [idea, setIdea] = useState("");
//   const [report, setReport] = useState("");
//   const [chartData, setChartData] = useState<any>(null);
//   const [loading, setLoading] = useState(false);

//   async function generateIdea() {
//     setLoading(true);

//     try {
//       const response = await fetch("/api/generate", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           idea,
//         }),
//       });

//       const data = await response.json();

//       setReport(data.report);
//       setChartData(data.chartData);
//     } catch (error) {
//       console.error(error);

//       setReport("Something went wrong.");
//       setChartData(null);
//     }

//     setLoading(false);
//   }

//   return (
//     <main className="min-h-screen bg-black text-white p-10">
//       <div className="max-w-6xl mx-auto">

//         <h1 className="text-5xl font-bold mb-6">
//           Bharat Product Manager AI
//         </h1>

//         <textarea
//           value={idea}
//           onChange={(e) => setIdea(e.target.value)}
//           placeholder="Describe your business idea..."
//           className="w-full h-48 p-4 rounded-lg bg-zinc-900 border border-zinc-700"
//         />

//         <button
//           onClick={generateIdea}
//           className="mt-6 bg-blue-600 px-8 py-4 rounded-lg font-semibold"
//         >
//           {loading ? "Generating..." : "Generate Report"}
//         </button>

//         {report && (
//           <>
//             <div className="mt-8 p-6 rounded-lg border border-zinc-700 whitespace-pre-wrap">
//               {report}
//             </div>

//             <div className="mt-10">
//               <Dashboard />
//               {chartData?.businessGrowth && (
//   <div className="mt-10">
//     <BusinessGrowthChart
//       data={chartData.businessGrowth}
//     />
//   </div>
// )}

// {chartData?.marketShare && (
//   <div className="mt-10">
//     <MarketShareChart
//       data={chartData.marketShare}
//     />
//   </div>
// )}
//             </div>

//             <div className="mt-4 text-sm text-zinc-500">
//               Chart Data Loaded:
//             </div>

//             <pre className="bg-zinc-900 p-4 rounded-lg overflow-auto text-xs mt-2">
//               {JSON.stringify(chartData, null, 2)}
//             </pre>
//           </>
//         )}

//       </div>
//     </main>
//   );
// }

import Link from "next/link";

const features = [
  {
    emoji: "\u{1fa7a}",
    title: "Health",
    description: "Symptoms, Emergency Help, Risk Analysis",
    link: "/health",
  },
  {
    emoji: "\u{1f686}",
    title: "Travel Buddy",
    description: "Transport & Hotel Comparison",
    link: "/travel",
  },
  {
    emoji: "\u{1f96c}",
    title: "Market Buddy",
    description: "Fruit & Vegetable Prices",
    link: "/market",
  },
  {
    emoji: "\u{1f957}",
    title: "Diet Buddy",
    description: "Weight Gain/Loss Plans",
    link: "/diet",
  },
  {
    emoji: "\u{1f680}",
    title: "Startup Buddy",
    description: "BRD, Market Research, Competitor Analysis",
    link: "/startup",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f8f5]">

      <div className="max-w-7xl mx-auto px-8 py-20">

        <div className="text-center">

          <p className="text-teal-500 font-semibold tracking-widest uppercase">
            Bharat Super App
          </p>

          <h1 className="text-6xl font-bold text-slate-900 mt-4">
            One AI Platform For Everyday Life
          </h1>

          <p className="text-slate-500 text-xl mt-6 max-w-4xl mx-auto">
            Business Planning, Health Assistance,
            Emergency Support, Diet Guidance,
            Market Intelligence and Travel Support -
            all powered by AI.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">

          {features.map((item) => (
            <Link key={item.title} href={item.link}>

              <div
                className="
                bg-white
                rounded-3xl
                p-8
                border
                border-teal-100
                shadow-md
                hover:shadow-2xl
                hover:-translate-y-2
                transition-all
                duration-300
                cursor-pointer
                h-full
              "
              >
                <div className="text-5xl">
                  {item.emoji}
                </div>

                <h2 className="text-2xl font-bold text-slate-900 mt-5">
                  {item.title}
                </h2>

                <p className="text-slate-500 mt-3">
                  {item.description}
                </p>

                <div className="mt-6 text-teal-600 font-semibold">
                  Explore
                </div>

              </div>

            </Link>
          ))}

        </div>

      </div>

    </main>
  );
}

// "use client";

// import { useState } from "react";
// import Dashboard from "./components/Dashboard";

// export default function Home() {
//   const [idea, setIdea] = useState("");
//   const [result, setResult] = useState("");
//   const [chartData, setChartData] = useState<any>(null);
//   const [loading, setLoading] = useState(false);

//   async function generateIdea() {
//     setLoading(true);

//     try {
//       const response = await fetch("/api/generate", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ idea }),
//       });

//       const data = await response.json();

//       setResult(data.report);
//       setChartData(data.chartData);

//     } catch (error) {
//       console.error(error);

//       setResult("Something went wrong.");
//       setChartData(null);
//     }

//     setLoading(false);
//   }

//   return (
//     <main className="min-h-screen bg-black text-white p-10">
//       <div className="max-w-5xl mx-auto">

//         <h1 className="text-5xl font-bold mb-6">
//           Bharat Product Manager AI
//         </h1>

//         <textarea
//           value={idea}
//           onChange={(e) => setIdea(e.target.value)}
//           placeholder="Describe your business idea..."
//           className="w-full h-48 p-4 rounded-lg bg-zinc-900 border border-zinc-700"
//         />

//         <button
//           onClick={generateIdea}
//           className="mt-6 bg-blue-600 px-8 py-4 rounded-lg"
//         >
//           {loading ? "Generating..." : "Generate Report"}
//         </button>

//         {result && (
//           <>
//             <div className="mt-8 p-6 rounded-lg border border-zinc-700 whitespace-pre-wrap">
//               {result}
//             </div>

//             <Dashboard chartData={chartData} />
//           </>
//         )}

//       </div>
//     </main>
//   );
// }
