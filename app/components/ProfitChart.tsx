"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  { name: "Profit", value: 70 },
  { name: "Cost", value: 30 },
];

const COLORS = [
  "#22c55e", // Green
  "#ef4444", // Red
];

export default function ProfitChart() {
  return (
    <div className="bg-zinc-900 p-6 rounded-xl h-96">
      <h2 className="text-xl font-bold mb-4">
        Profit Distribution
      </h2>

      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={120}
            label={(props) => {
  const percent = Number(props.percent || 0);

  return `${props.name} ${(
    percent * 100
  ).toFixed(0)}%`;
}}
            
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}