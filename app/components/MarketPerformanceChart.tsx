"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

interface Props {
  data: {
    year: string;
    value: number;
  }[];
}

export default function MarketPerformanceChart({
  data,
}: Props) {
  return (
    <div className="bg-zinc-900 p-6 rounded-xl h-[450px]">
      <h2 className="text-xl font-bold mb-4">
        Market Performance Forecast
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <LineChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 10,
            bottom: 10,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="year" />

          <YAxis />

          <Tooltip />

          <Legend />

          <Line
            type="monotone"
            dataKey="value"
            name="Market Growth %"
            stroke="#3b82f6"
            strokeWidth={4}
            dot={{ r: 6 }}
            activeDot={{ r: 10 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}