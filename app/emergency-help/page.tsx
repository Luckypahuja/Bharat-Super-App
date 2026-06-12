"use client";

import { useState } from "react";

export default function EmergencyHelpPage() {
  const [emergencyType, setEmergencyType] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [listening, setListening] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [result, setResult] =
    useState<any>(null);

  const getEmergencyHelp = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        "/api/emergency-help",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            emergencyType,
            description,
          }),
        }
      );

      const data = await res.json();

      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const startVoiceInput = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Speech Recognition is not supported in this browser."
      );
      return;
    }

    const recognition =
      new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.start();

    setListening(true);

    recognition.onresult = (
      event: any
    ) => {
      const text =
        event.results[0][0].transcript;

      setDescription(text);

      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
    };
  };

  return (
    <main className="min-h-screen bg-[#f7f8f5] p-10">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-bold text-slate-900">
          🚨 Emergency Help
        </h1>

        <p className="text-slate-500 mt-3">
          Get instant AI-powered first aid guidance.
        </p>

        <div className="bg-white mt-10 p-8 rounded-3xl shadow">

          <select
            value={emergencyType}
            onChange={(e) =>
              setEmergencyType(e.target.value)
            }
            className="w-full p-4 border rounded-xl"
          >
            <option value="">
              Select Emergency Type
            </option>

            <option>🩸 Bleeding</option>
            <option>🔥 Burn</option>
            <option>⚡ Electric Shock</option>
            <option>🫁 Breathing Problem</option>
            <option>💔 Heart Attack</option>
            <option>🧠 Stroke</option>
            <option>🐍 Snake Bite</option>
            <option>☠️ Poisoning</option>
            <option>🚗 Road Accident</option>
            <option>🤕 Fracture</option>
          </select>

          <textarea
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            placeholder="Describe the emergency..."
            className="
              w-full
              h-40
              mt-5
              p-4
              border
              rounded-xl
            "
          />

          <div className="flex gap-4 mt-6">

            <button
              onClick={startVoiceInput}
              className="
                bg-blue-500
                hover:bg-blue-600
                text-white
                px-8
                py-4
                rounded-xl
              "
            >
              🎤{" "}
              {listening
                ? "Listening..."
                : "Speak Situation"}
            </button>

            <button
              onClick={getEmergencyHelp}
              disabled={loading}
              className="
                bg-red-500
                hover:bg-red-600
                text-white
                px-8
                py-4
                rounded-xl
              "
            >
              {loading
                ? "Analyzing..."
                : "🚨 Get Emergency Help"}
            </button>

          </div>

        </div>

        {result && (

          <div className="grid md:grid-cols-3 gap-6 mt-10">

            {/* Home Treatment */}

            <div className="bg-white p-6 rounded-3xl shadow">
              <h3 className="text-xl font-bold mb-4">
                🏠 Home Treatment
              </h3>

              {result.homeTreatment?.map(
                (item: string, index: number) => (
                  <p
                    key={index}
                    className="mt-3 text-slate-700"
                  >
                    🏠 {item}
                  </p>
                )
              )}
            </div>

            {/* Remote Treatment */}

            <div className="bg-white p-6 rounded-3xl shadow">
              <h3 className="text-xl font-bold mb-4">
                🌿 Remote Survival Treatment
              </h3>

              {result.remoteTreatment?.map(
                (item: string, index: number) => (
                  <p
                    key={index}
                    className="mt-3 text-slate-700"
                  >
                    🌿 {item}
                  </p>
                )
              )}
            </div>

            {/* Medical Urgency */}

            <div className="bg-white p-6 rounded-3xl shadow">
              <h3 className="text-xl font-bold mb-4">
                ⏳ Medical Urgency
              </h3>

              <p className="font-bold text-red-600 text-lg">
                🚨 {result.urgencyLevel}
              </p>

              <p className="mt-4 text-slate-700">
                {result.safeDelayTime}
              </p>

              <p className="mt-4 text-slate-500">
                {result.reason}
              </p>
            </div>

          </div>

        )}

      </div>
    </main>
  );
}