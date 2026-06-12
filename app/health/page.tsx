"use client";

import Link from "next/link";

const features = [
  {
    emoji: "\u{1f48a}",
    title: "Medicine Guide",
    description:
      "Get age-based medicine suggestions for adults and children.",
    link: "/medicine",
  },
  {
    emoji: "\u{1fa7a}",
    title: "Symptom Checker",
    description:
      "Analyze symptoms and understand possible health conditions.",
    link: "/symptom-checker",
  },
  {
    emoji: "\u{1f6a8}",
    title: "Emergency Help",
    description:
      "Receive instant first-aid guidance during emergencies.",
    link: "/emergency-help",
  },
];

export default function HealthPage() {
  return (
    <main className="min-h-screen bg-[#f7f8f5]">
      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* Hero Section */}

        <div className="text-center">

          <p className="text-teal-500 font-semibold tracking-[4px] uppercase">
            Bharat Super App
          </p>

          <h1 className="text-5xl font-extrabold text-slate-900 mt-6">
            AI Health Assistant
          </h1>

          <p className="text-slate-500 text-lg mt-8 max-w-4xl mx-auto leading-relaxed">
            Get medical guidance, medicine suggestions,
            symptom analysis and emergency help in one
            intelligent platform.
          </p>

          <div className="flex flex-wrap justify-center gap-5 mt-10">

            <Link href="/medicine">
              <button className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg transition">
                Start Consultation
              </button>
            </Link>

            <Link href="/emergency-help">
              <button className="border-2 border-red-400 text-red-500 px-8 py-4 rounded-full font-semibold hover:bg-red-50 transition">
                Emergency Help
              </button>
            </Link>

          </div>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-3 gap-6 mt-16">

          {features.map((item) => (
            <Link key={item.title} href={item.link}>
              <div
                className="
                bg-white
                rounded-3xl
                p-6
                border
                border-teal-100
                shadow-sm
                hover:shadow-lg
                hover:-translate-y-1
                transition-all
                duration-300
                cursor-pointer
                text-center
                h-full
              "
              >
                <div className="text-4xl mb-6">
                  {item.emoji}
                </div>

                <h2 className="text-xl font-bold text-slate-900">
                  {item.title}
                </h2>

                <p className="text-slate-500 mt-4 leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-6 text-teal-600 font-semibold">
                  Explore
                </div>
              </div>
            </Link>
          ))}

        </div>

      </div>
    </main>
  );
}
