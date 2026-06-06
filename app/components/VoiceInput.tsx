"use client";

import { Mic } from "lucide-react";

type Props = {
  onTranscript: (text: string) => void;
};

export default function VoiceInput({
  onTranscript,
}: Props) {
  const startListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Speech Recognition is not supported in this browser. Please use Google Chrome."
      );
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "hi-IN";

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.start();

    recognition.onstart = () => {
      console.log("Listening...");
    };

   recognition.onresult = async (event: any) => {
  const transcript =
    event.results[0][0].transcript;

  console.log("Original:", transcript);

  try {
    const response = await fetch(
      "/api/translate",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          text: transcript,
        }),
      }
    );

    const data =
      await response.json();

    console.log(
      "English:",
      data.english
    );

    onTranscript(data.english);

  } catch (error) {
    console.error(error);

    onTranscript(transcript);
  }
};

    recognition.onerror = (event: any) => {
      console.error(
        "Speech Recognition Error:",
        event.error
      );

      alert(
        "Could not recognize speech. Please try again."
      );
    };

    recognition.onend = () => {
      console.log("Stopped Listening");
    };
  };

  return (
    <button
      onClick={startListening}
      title="Voice Input"
      className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-full transition"
    >
      <Mic size={20} />
    </button>
  );
}