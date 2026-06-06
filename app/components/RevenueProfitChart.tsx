"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

interface Props {
  data: {
    year: string;
    revenue: number;
    profit: number;
  }[];
}

export default function RevenueProfitChart({
  data,
}: Props) {
  return (
    <div className="bg-zinc-900 p-6 rounded-xl h-[450px]">
      <h2 className="text-xl font-bold mb-4">
        Revenue vs Profit
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="year" />

          <YAxis />

          <Tooltip />

          <Legend />

          <Bar
            dataKey="revenue"
            fill="#3b82f6"
            name="Revenue"
          />

          <Bar
            dataKey="profit"
            fill="#22c55e"
            name="Profit"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}