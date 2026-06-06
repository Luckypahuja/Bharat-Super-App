"use client";

import { useState } from "react";
import VoiceInput from "./VoiceInput";

export default function MedicineGuide() {
  const [symptom, setSymptom] = useState("");
  const [age, setAge] = useState("");

  return (
    <div className="bg-white rounded-3xl p-8 shadow-lg border border-teal-100">

      <h2 className="text-3xl font-bold text-slate-900">
        💊 Medicine Guide
      </h2>

      <p className="text-slate-500 mt-2">
        Enter symptoms and get AI health suggestions
      </p>

      <div className="mt-8 space-y-4">

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className="w-full p-4 rounded-xl border"
        />

        <div className="relative">

          <textarea
            placeholder="Fever, headache, cough..."
            value={symptom}
            onChange={(e) =>
              setSymptom(e.target.value)
            }
            className="w-full h-32 p-4 rounded-xl border"
          />

          <div className="absolute bottom-4 right-4">
            <VoiceInput
              onTranscript={(text) =>
                setSymptom(text)
              }
            />
          </div>

        </div>

        <button
          className="
          bg-teal-500
          text-white
          px-8
          py-4
          rounded-xl
          font-semibold
          "
        >
          Analyze
        </button>

      </div>

    </div>
  );
}