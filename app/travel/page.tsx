"use client";

import VoiceInput from "../components/VoiceInput";

export default function TravelPage() {
  return (
    <main className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold">
        Travel Buddy
      </h1>

      <div className="grid md:grid-cols-2 gap-4 mt-8">

        <input
          placeholder="Starting Location"
          className="p-4 rounded-xl bg-zinc-900 border border-zinc-700"
        />

        <input
          placeholder="Destination"
          className="p-4 rounded-xl bg-zinc-900 border border-zinc-700"
        />

      </div>

      <button className="mt-6 bg-purple-600 px-6 py-3 rounded-xl">
        Compare Routes
      </button>

    </main>
  );
}