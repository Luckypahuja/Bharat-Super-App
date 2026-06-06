"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { year: "Year 1", revenue: 40 },
  { year: "Year 2", revenue: 180 },
  { year: "Year 3", revenue: 550 },
];

export default function RevenueChart() {
  return (
    <div className="bg-zinc-900 p-6 rounded-xl h-96">
      <h2 className="text-xl mb-4">
        Revenue Forecast
      </h2>

      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Line dataKey="revenue" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}