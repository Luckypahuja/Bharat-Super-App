import Link from "next/link";

export default function VoiceConsultationPage() {
  return (
    <main className="min-h-screen bg-[#f7f8f5] p-10">
      <div className="max-w-4xl mx-auto">
        <p className="text-teal-500 font-semibold tracking-widest uppercase">
          Bharat Super App
        </p>

        <h1 className="text-5xl font-bold text-slate-900 mt-4">
          Voice Consultation
        </h1>

        <p className="text-slate-500 text-lg mt-5 leading-relaxed">
          Voice consultation is being prepared. For now, use Medicine Guide,
          Symptom Checker, or Emergency Help from the Health Assistant.
        </p>

        <Link
          href="/health"
          className="inline-block mt-8 bg-teal-500 hover:bg-teal-600 text-white px-8 py-4 rounded-full font-semibold transition"
        >
          Back to Health Assistant
        </Link>
      </div>
    </main>
  );
}
