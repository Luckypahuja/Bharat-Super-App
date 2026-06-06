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

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white p-10">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-6xl font-bold text-center">
          Bharat Super App
        </h1>

        <p className="text-center text-zinc-400 mt-4">
          One AI Platform for Business, Health, Diet, Markets and Travel
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-12">

          <Link href="/startup">
            <div className="bg-zinc-900 p-6 rounded-3xl">
              <h2>🚀 Startup Buddy</h2>
              <p>BRD, Market Research, Competitor Analysis</p>
            </div>
          </Link>

          <Link href="/health">
            <div className="bg-zinc-900 p-6 rounded-3xl">
              <h2>🩺 Health Assistant</h2>
              <p>Symptoms, First Aid, Risk Analysis</p>
            </div>
          </Link>

          <Link href="/diet">
            <div className="bg-zinc-900 p-6 rounded-3xl">
              <h2>🥗 Diet Buddy</h2>
              <p>Weight Gain/Loss Plans</p>
            </div>
          </Link>

          <Link href="/market">
            <div className="bg-zinc-900 p-6 rounded-3xl">
              <h2>🥬 Market Buddy</h2>
              <p>Fruit & Vegetable Prices</p>
            </div>
          </Link>

          <Link href="/travel">
            <div className="bg-zinc-900 p-6 rounded-3xl">
              <h2>🚆 Travel Buddy</h2>
              <p>Transport & Hotel Comparison</p>
            </div>
          </Link>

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