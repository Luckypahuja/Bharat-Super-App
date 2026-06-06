"use client";

import { useState } from "react";
import VoiceInput from "../components/VoiceInput";

export default function MedicinePage() {
  const [age, setAge] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function analyzeSymptoms() {
    try {
      setLoading(true);

      const response = await fetch("/api/medicine", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          age,
          symptoms,
        }),
      });

      const data = await response.json();

      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f8f5] p-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-slate-900">
          💊 Medicine Guide
        </h1>

        <p className="text-slate-500 mt-3">
          Enter symptoms and get medicine suggestions.
        </p>

        <div className="bg-white mt-10 p-8 rounded-3xl shadow">
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="w-full p-4 border rounded-xl mb-5"
          />

          <div className="relative">
            <textarea
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="Describe symptoms..."
              className="w-full h-40 p-4 border rounded-xl"
            />

            <div className="absolute bottom-4 right-4">
              <VoiceInput
                onTranscript={(text) => setSymptoms(text)}
              />
            </div>
          </div>

          <button
            onClick={analyzeSymptoms}
            className="
            mt-6
            bg-teal-500
            hover:bg-teal-600
            text-white
            px-8
            py-4
            rounded-xl
            "
          >
            {loading ? "Analyzing..." : "Analyze Symptoms"}
          </button>

          {result && (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">

              <div className="bg-white p-5 rounded-2xl shadow border">
                <h3 className="font-bold">
                  🩺 Possible Condition
                </h3>
                <p className="text-slate-500 mt-2">
                  {result.condition}
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow border">
                <h3 className="font-bold">
                  👶 Child Medicines
                </h3>
                <p className="text-slate-500 mt-2">
                  {result.childMedicines?.join(", ")}
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow border">
                <h3 className="font-bold">
                  🧑 Adult Medicines
                </h3>
                <p className="text-slate-500 mt-2">
                  {result.adultMedicines?.join(", ")}
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow border">
                <h3 className="font-bold">
                  🥗 Foods To Eat
                </h3>
                <p className="text-slate-500 mt-2">
                  {result.foodsToEat?.join(", ")}
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow border">
                <h3 className="font-bold">
                  🚫 Foods To Avoid
                </h3>
                <p className="text-slate-500 mt-2">
                  {result.foodsToAvoid?.join(", ")}
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow border">
                <h3 className="font-bold">
                  🏠 Home Remedies
                </h3>
                <p className="text-slate-500 mt-2">
                  {result.homeRemedies?.join(", ")}
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow border">
                <h3 className="font-bold">
                  🌿 Ayurvedic Remedies
                </h3>
                <p className="text-slate-500 mt-2">
                  {result.ayurvedicRemedies?.join(", ")}
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow border">
                <h3 className="font-bold">
                  ⚠ Risk Level
                </h3>
                <p className="text-slate-500 mt-2">
                  {result.riskLevel}
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow border">
  <h3 className="font-bold">
    👨‍⚕️ Doctor Consultation
  </h3>

  <p className="text-slate-500 mt-2">
    {result.doctorNeeded}
  </p>
</div>

            </div>
          )}
        </div>
      </div>
    </main>
  );
}

