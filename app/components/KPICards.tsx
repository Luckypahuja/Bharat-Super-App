"use client";

export default function KPICards() {
  return (
    <div className="grid grid-cols-4 gap-4">

      <div className="bg-zinc-900 p-6 rounded-xl">
        <h3>Startup Cost</h3>
        <p className="text-3xl font-bold">
          ₹15L
        </p>
      </div>

      <div className="bg-zinc-900 p-6 rounded-xl">
        <h3>Success Rate</h3>
        <p className="text-3xl font-bold">
          65%
        </p>
      </div>

      <div className="bg-zinc-900 p-6 rounded-xl">
        <h3>Investor Score</h3>
        <p className="text-3xl font-bold">
          7.5/10
        </p>
      </div>

      <div className="bg-zinc-900 p-6 rounded-xl">
        <h3>Year 3 Revenue</h3>
        <p className="text-3xl font-bold">
          ₹5.5Cr
        </p>
      </div>

    </div>
  );
}