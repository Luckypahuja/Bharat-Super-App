"use client";
import VoiceInput from "../components/VoiceInput";
export default function MarketPage() {
  return (
    <main className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold">
        Veggie Bazaar
      </h1>

      <input
        placeholder="Enter City"
        className="w-full mt-8 p-4 rounded-xl bg-zinc-900 border border-zinc-700"
      />

      <button className="mt-6 bg-orange-600 px-6 py-3 rounded-xl">
        Check Prices
      </button>

    </main>
  );
}