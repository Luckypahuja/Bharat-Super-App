"use client";

import { useState } from "react";
import jsPDF from "jspdf";

export default function SymptomCheckerPage() {
  const [age, setAge] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [duration, setDuration] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const analyzeSymptoms = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/symptom-checker", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          age,
          symptoms,
          duration,
        }),
      });

      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  const downloadPDF = () => {
  if (!result) return;

  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Health Report", 20, 20);

  doc.setFontSize(12);

  doc.text(`Age: ${age}`, 20, 40);
  doc.text(`Symptoms: ${symptoms}`, 20, 50);
  doc.text(`Duration: ${duration}`, 20, 60);

  let y = 80;

  doc.text("Possible Diseases:", 20, y);
  y += 10;

  result.possibleDiseases?.forEach(
    (disease: any) => {
      doc.text(
        `${disease.name} (${disease.confidence})`,
        25,
        y
      );
      y += 10;
    }
  );

  y += 10;

  doc.text("Warning Signs:", 20, y);
  y += 10;

  result.warningSigns?.forEach(
    (sign: string) => {
      doc.text(`- ${sign}`, 25, y);
      y += 10;
    }
  );

  y += 10;

  doc.text(
    `Doctor Recommendation: ${result.doctorNeeded}`,
    20,
    y
  );

  doc.save("health-report.pdf");
};

  return (
    <main className="min-h-screen bg-[#f7f8f5] p-10">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-5xl font-bold text-slate-900">
          🩺 Symptom Checker
        </h1>

        <p className="text-slate-500 mt-3">
          Analyze symptoms and discover possible health conditions.
        </p>

        <div className="bg-white mt-10 p-8 rounded-3xl shadow">

          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="w-full p-4 border rounded-xl mb-5"
          />

          <textarea
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            placeholder="Describe your symptoms..."
            className="w-full h-40 p-4 border rounded-xl"
          />

          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="w-full p-4 border rounded-xl mt-5"
          >
            <option value="">
              Select Duration
            </option>

            <option>
              Less than 24 hours
            </option>

            <option>
              1-3 days
            </option>

            <option>
              4-7 days
            </option>

            <option>
              More than 1 week
            </option>
          </select>

          <button
            onClick={analyzeSymptoms}
            disabled={loading}
            className="
            mt-6
            bg-teal-500
            hover:bg-teal-600
            text-white
            px-8
            py-4
            rounded-xl
            transition
            "
          >
            {loading ? "Analyzing..." : "Analyze Symptoms"}
          </button>
          {result && (
  <button
    onClick={downloadPDF}
    className="
      mt-6
      ml-4
      bg-blue-600
      hover:bg-blue-700
      text-white
      px-8
      py-4
      rounded-xl
      transition
    "
  >
    📄 Download Report
  </button>
)}

        </div>

        {result && (

          <div className="grid md:grid-cols-2 gap-6 mt-10">

            {/* Possible Diseases */}

            <div className="bg-white p-6 rounded-3xl shadow">
              <h3 className="font-bold text-xl text-slate-900 mb-4">
                🦠 Possible Diseases
              </h3>

              {result.possibleDiseases?.map(
                (disease: any, index: number) => (
                  <div
                    key={index}
                    className="
                    mt-4
                    p-4
                    rounded-2xl
                    bg-slate-50
                    border
                    border-slate-200
                    "
                  >
                    <h4 className="font-bold text-lg">
                      🦠 {disease.name}
                    </h4>

                    <p className="text-teal-600 font-semibold mt-2">
                      📊 Confidence: {disease.confidence}
                    </p>

                    <p className="text-slate-600 mt-2">
                      {disease.reason}
                    </p>
                  </div>
                )
              )}
            </div>

            {/* Warning Signs */}

            <div className="bg-white p-6 rounded-3xl shadow">
              <h3 className="font-bold text-xl text-slate-900 mb-4">
                ⚠️ Warning Signs
              </h3>

              {result.warningSigns?.map(
                (item: string, index: number) => (
                  <p
                    key={index}
                    className="mt-2 text-slate-700"
                  >
                    ⚠️ {item}
                  </p>
                )
              )}
            </div>

            {/* Doctor Recommendation */}

            <div className="bg-white p-6 rounded-3xl shadow md:col-span-2">
              <h3 className="font-bold text-xl text-slate-900">
                👨‍⚕️ Doctor Recommendation
              </h3>

              <p className="text-slate-600 mt-4">
                👨‍⚕️ {result.doctorNeeded}
              </p>
            </div>

            {/* Home Treatment */}

            <div className="bg-white p-6 rounded-3xl shadow md:col-span-2">
              <h3 className="font-bold text-xl text-slate-900">
                🏠 Home Treatment
              </h3>

              <p className="mt-4 font-semibold">
                {result.homeTreatmentPossible
                  ? "✅ Can be managed at home"
                  : "🚨 Doctor visit recommended"}
              </p>

              <p className="mt-2 text-slate-600">
                {result.homeTreatmentReason}
              </p>
            </div>

            {/* Foods To Eat */}

            <div className="bg-white p-6 rounded-3xl shadow">
              <h3 className="font-bold text-xl text-slate-900">
                🍎 Foods To Eat
              </h3>

              {result.foodsToEat?.map(
                (item: string, index: number) => (
                  <p
                    key={index}
                    className="mt-3 text-slate-700"
                  >
                    🍏 {item}
                  </p>
                )
              )}
            </div>

            {/* Foods To Avoid */}

            <div className="bg-white p-6 rounded-3xl shadow">
              <h3 className="font-bold text-xl text-slate-900">
                🚫 Foods To Avoid
              </h3>

              {result.foodsToAvoid?.map(
                (item: string, index: number) => (
                  <p
                    key={index}
                    className="mt-3 text-slate-700"
                  >
                    🚫 {item}
                  </p>
                )
              )}
            </div>

          </div>

        )}

      </div>
    </main>
  );
}