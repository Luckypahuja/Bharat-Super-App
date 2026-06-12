"use client";

import { useState } from "react";

export default function TravelPage() {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [transport, setTransport] = useState("");
  const [days, setDays] = useState("");
  const [people, setPeople] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const generateTravelPlan = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/travel", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          source,
          destination,
          transport,
          days,
          people,
        }),
      });

      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Failed to generate travel plan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f7f8f5] p-10">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-bold text-slate-900">
          ✈️ Travel Buddy
        </h1>

        <p className="text-slate-500 mt-3">
          Smart Travel Planning, Budgeting and Guidance
        </p>

        <div className="bg-white mt-10 p-8 rounded-3xl shadow">

          <div className="grid md:grid-cols-2 gap-5">

            <input
              value={source}
              onChange={(e) => setSource(e.target.value)}
              placeholder="Starting Location"
              className="w-full p-4 border rounded-xl"
            />

            <input
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Destination"
              className="w-full p-4 border rounded-xl"
            />

            <select
              value={transport}
              onChange={(e) => setTransport(e.target.value)}
              className="w-full p-4 border rounded-xl"
            >
              <option value="">Select Transport</option>
              <option>🚗 Car</option>
              <option>🚌 Bus</option>
              <option>🚆 Train</option>
              <option>✈️ Flight</option>
            </select>

            <input
              type="number"
              value={days}
              onChange={(e) => setDays(e.target.value)}
              placeholder="Number of Days"
              className="w-full p-4 border rounded-xl"
            />

            <input
              type="number"
              value={people}
              onChange={(e) => setPeople(e.target.value)}
              placeholder="Number of People"
              className="w-full p-4 border rounded-xl"
            />

          </div>

          <button
            onClick={generateTravelPlan}
            disabled={loading}
            className="mt-6 bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-xl"
          >
            {loading
              ? "Generating..."
              : "Generate Travel Plan"}
          </button>

        </div>

        {result && (
          <div className="grid md:grid-cols-2 gap-6 mt-10">

            <div className="bg-white p-6 rounded-3xl shadow">
              <h3 className="font-bold text-xl">
                📍 Distance
              </h3>
              <p className="mt-3">
                {result.distance}
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow">
              <h3 className="font-bold text-xl">
                ⏱ Travel Time
              </h3>
              <p className="mt-3">
                {result.travelTime}
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow">
              <h3 className="font-bold text-xl">
                🔄 Route Guidance
              </h3>
              <p className="mt-3">
                {result.routeSuggestion}
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow">
              <h3 className="font-bold text-xl">
                💰 Travel Cost
              </h3>
              <p className="mt-3">
                {result.travelCost}
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow">
              <h3 className="font-bold text-xl">
                🌦 Weather
              </h3>
              <p className="mt-3">
                {result.weather}
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow">
              <h3 className="font-bold text-xl">
                👕 Clothes To Carry
              </h3>
              <p className="mt-3">
                {result.clothing}
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow">
              <h3 className="font-bold text-xl">
                🍽 Food Cost
              </h3>
              <p className="mt-3">
                {result.foodCost}
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow">
              <h3 className="font-bold text-xl">
                🏨 Hotel Cost
              </h3>
              <p className="mt-3">
                {result.hotelCost}
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow md:col-span-2">
              <h3 className="font-bold text-xl">
                💵 Total Trip Cost
              </h3>
              <p className="mt-3 text-green-600 font-bold text-xl">
                {result.totalCost}
              </p>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow">
  <h3 className="font-bold text-xl mb-4">
    📸 Tourist Places
  </h3>

  <ul className="space-y-2">
    {result.touristPlaces?.map(
      (place: string, index: number) => (
        <li key={index}>
          📍 {place}
        </li>
      )
    )}
  </ul>
</div>

<div className="bg-white p-6 rounded-3xl shadow">
  <h3 className="font-bold text-xl mb-4">
    🪂 Adventure Activities
  </h3>

  <ul className="space-y-2">
    {result.adventureActivities?.map(
      (activity: string, index: number) => (
        <li key={index}>
          🎯 {activity}
        </li>
      )
    )}
  </ul>
</div>

<div className="bg-white p-6 rounded-3xl shadow">
  <h3 className="font-bold text-xl mb-4">
    🍲 Famous Foods
  </h3>

  <ul className="space-y-2">
    {result.famousFoods?.map(
      (food: string, index: number) => (
        <li key={index}>
          🍽️ {food}
        </li>
      )
    )}
  </ul>
</div>

       

        <div className="bg-white p-6 rounded-3xl shadow">
  <h3 className="font-bold text-xl mb-4">
    🚗 Vehicle Rentals
  </h3>

  <p className="text-slate-700">
    {result.vehicleRental}
  </p>
</div>

<div className="bg-white p-6 rounded-3xl shadow">
  <h3 className="font-bold text-xl mb-4">
    ⛽ Fuel Price
  </h3>

  <p className="text-slate-700">
    {result.fuelPrice}
  </p>
</div>

<div className="bg-white p-6 rounded-3xl shadow">
  <h3 className="font-bold text-xl mb-4">
    🎒 Essentials To Carry
  </h3>

  <ul className="space-y-2">
    {result.essentials?.map(
      (item: string, index: number) => (
        <li key={index}>
          🎒 {item}
        </li> 
      )
    )}
  </ul>
</div>

<div className="bg-white p-6 rounded-3xl shadow">
  <h3 className="font-bold text-xl mb-4">
    ⚠️ Safety Tips
  </h3>

  <ul className="space-y-2">
    {result.safetyTips?.map(
      (tip: string, index: number) => (
        <li key={index}>
          ⚠️ {tip}
        </li>
      )
    )}
  </ul>
</div>

<div className="bg-white p-6 rounded-3xl shadow">
  <h3 className="font-bold text-xl mb-4">
    📞 Emergency Numbers
  </h3>

  <ul className="space-y-2">
    {result.localEmergencyNumbers?.map(
      (number: string, index: number) => (
        <li key={index}>
          ☎️ {number}
        </li>
      )
    )}
  </ul>
</div>

<div className="bg-white p-6 rounded-3xl shadow md:col-span-2">
  <h3 className="font-bold text-xl mb-4">
    ⭐ Traveller Reviews
  </h3>

  <ul className="space-y-3">
    {result.travellerReviews?.map(
      (review: string, index: number) => (
        <li key={index}>
          ⭐ {review}
        </li>
      )
    )}

    
  </ul>

  
</div>

   </div>
        )}

      </div>
    </main>
  );
}