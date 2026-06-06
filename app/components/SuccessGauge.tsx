"use client";

import CountUp from "react-countup";

export default function SuccessGauge() {
  return (
    <div className="bg-zinc-900 p-6 rounded-xl">
      <h2 className="mb-3">
        Success Probability
      </h2>

      <div className="text-6xl font-bold">
        <CountUp end={68} />%
      </div>
    </div>
  );
}