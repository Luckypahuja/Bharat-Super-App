"use client";

import VoiceInput from "../components/VoiceInput";

export default function DietPage() {
  return (
    <main className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold">
        Diet Buddy
      </h1>

      <div className="grid md:grid-cols-2 gap-4 mt-8">

        <input
          placeholder="Age"
          className="p-4 rounded-xl bg-zinc-900 border border-zinc-700"
        />

        <input
          placeholder="Weight (kg)"
          className="p-4 rounded-xl bg-zinc-900 border border-zinc-700"
        />

        <input
          placeholder="Height (cm)"
          className="p-4 rounded-xl bg-zinc-900 border border-zinc-700"
        />

        <select
          className="p-4 rounded-xl bg-zinc-900 border border-zinc-700"
        >
          <option>Lose Weight</option>
          <option>Gain Weight</option>
          <option>Maintain Weight</option>
        </select>

      </div>

      <button className="mt-6 bg-green-600 px-6 py-3 rounded-xl">
        Generate Diet Plan
      </button>

    </main>
  );
}