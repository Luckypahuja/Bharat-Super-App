// "use client";

// // import {
// //   LineChart,
// //   Line,
// //   XAxis,
// //   YAxis,
// //   Tooltip,
// //   Legend,
// //   CartesianGrid,
// //   ResponsiveContainer,
// // } from "recharts";

// import {
//  ResponsiveContainer,
//  LineChart,
//  Line,
//  XAxis,
//  YAxis,
//  CartesianGrid,
//  Tooltip,
//  Legend,
// } from "recharts";

// export default function BusinessGrowthChart({
//   data,
// }: {
//   data: any[];
// }) {
//   return (
//     <div className="bg-zinc-900 p-6 rounded-xl h-[450px]">
//       <h2 className="text-xl font-bold mb-4">
//         Business Growth Forecast
//       </h2>

//       <ResponsiveContainer width="100%" height="100%">
//         <LineChart data={data}>
//           <CartesianGrid strokeDasharray="3 3" />

//           <XAxis dataKey="year" />

//           <YAxis />

//           <Tooltip />

//           <Legend />

//           <Line
//             type="monotone"
//             dataKey="value"
//             stroke="#22c55e"
//             strokeWidth={4}
//           />
//         </LineChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }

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

export default function BusinessGrowthChart({
  data,
}: Props) {
  return (
    <div className="bg-zinc-900 p-6 rounded-xl h-[450px]">
      <h2 className="text-xl font-bold mb-4">
        Business Growth Forecast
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
            name="Growth"
            stroke="#22c55e"
            strokeWidth={4}
            dot={{ r: 6 }}
            activeDot={{ r: 10 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}