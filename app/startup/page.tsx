"use client";

import { useState } from "react";
import Dashboard from "../components/Dashboard";
import VoiceInput from "../components/VoiceInput";
export default function Home() {
  const [idea, setIdea] = useState("");
  const [result, setResult] = useState("");
  const [chartData, setChartData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function generateIdea() {
    setLoading(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idea }),
      });

      const data = await response.json();

      setResult(data.report);
      setChartData(data.chartData);

    } catch (error) {
      console.error(error);

      setResult("Something went wrong.");
      setChartData(null);
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-5xl font-bold mb-6">
          Bharat Product Manager AI
        </h1>

        {/* <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Describe your business idea..."
          className="w-full h-48 p-4 rounded-lg bg-zinc-900 border border-zinc-700"
        /> */}

        <div className="relative">

  <textarea
    value={idea}
    onChange={(e) => setIdea(e.target.value)}
    placeholder="Describe your business idea..."
    className="w-full h-48 p-4 pr-20 rounded-lg bg-zinc-900 border border-zinc-700"
  />

  <div className="absolute bottom-4 right-4">
    <VoiceInput
      onTranscript={(text) =>
        setIdea((prev) => prev + " " + text)
      }
    />
  </div>

</div>

        <button
          onClick={generateIdea}
          className="mt-6 bg-blue-600 px-8 py-4 rounded-lg"
        >
          {loading ? "Generating..." : "Generate Report"}
        </button>

        {result && (
          <>
            <div className="mt-8 p-6 rounded-lg border border-zinc-700 whitespace-pre-wrap">
              {result}
            </div>

            <Dashboard chartData={chartData} />
          </>
        )}

      </div>
    </main>
  );
}