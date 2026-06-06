// // "use client";

// // import ProfitChart from "./ProfitChart";
// // import MarketPerformanceChart from "./MarketPerformanceChart";

// // export default function Dashboard() {
// //   return (
// //     <div>
// //       <h1>Dashboard Test</h1>
// //       <ProfitChart />
// //     </div>
// //   );
// // }

// "use client";

// import ProfitChart from "./ProfitChart";
// import BusinessGrowthChart from "./BusinessGrowthChart";
// import MarketPerformanceChart from "./MarketPerformanceChart";
// import MarketShareChart from "./MarketShareChart";

// const businessGrowthData = [
//   { year: "Year 1", value: 100 },
//   { year: "Year 2", value: 350 },
//   { year: "Year 3", value: 900 },
// ];

// const marketPerformanceData = [
//   { year: "Year 1", value: 5 },
//   { year: "Year 2", value: 12 },
//   { year: "Year 3", value: 22 },
// ];

// export default function Dashboard() {
//   return (
//     <div className="mt-10 space-y-8">

//       <ProfitChart />

//       <BusinessGrowthChart
//         data={businessGrowthData}
//       />

//       <MarketPerformanceChart
//         data={marketPerformanceData}
//       />

//     </div>
//   );
// }

// "use client";

// import ProfitChart from "./ProfitChart";
// import BusinessGrowthChart from "./BusinessGrowthChart";
// import MarketPerformanceChart from "./MarketPerformanceChart";
// import MarketShareChart from "./MarketShareChart";
// import RevenueProfitChart from "./RevenueProfitChart";
// import SalesRevenueProfitChart from "./SalesRevenueProfitChart";
// import KPICards from "./KPICards";
// <KPICards />

// const businessGrowthData = [
//   { year: "Year 1", value: 100 },
//   { year: "Year 2", value: 350 },
//   { year: "Year 3", value: 900 },
// ];

// const marketPerformanceData = [
//   { year: "Year 1", value: 5 },
//   { year: "Year 2", value: 12 },
//   { year: "Year 3", value: 22 },
// ];

// const marketShareData = [
//   {
//     name: "Leader 1",
//     value: 45,
//   },
//   {
//     name: "Leader 2",
//     value: 25,
//   },
//   {
//     name: "Leader 3",
//     value: 15,
//   },
//   {
//     name: "Others",
//     value: 15,
//   },
// ];

// export default function Dashboard() {
//   return (
//     <div className="mt-10 space-y-8">

//       <ProfitChart />

//       <BusinessGrowthChart
//         data={businessGrowthData}
//       />

//       <MarketPerformanceChart
//         data={marketPerformanceData}
//       />

//       <MarketShareChart
//         data={marketShareData}
//       />

//     </div>
//   );
// }

// const revenueProfitData = [
//   {
//     year: "Year 1",
//     revenue: 40,
//     profit: -15,
//   },
//   {
//     year: "Year 2",
//     revenue: 180,
//     profit: 20,
//   },
//   {
//     year: "Year 3",
//     revenue: 550,
//     profit: 140,
//   },
// ];
// <RevenueProfitChart
//   data={revenueProfitData}
// />

// const salesRevenueProfitData = [
//   {
//     year: "Year 1",
//     sales: 35,
//     revenue: 40,
//     profit: -15,
//   },
//   {
//     year: "Year 2",
//     sales: 160,
//     revenue: 180,
//     profit: 20,
//   },
//   {
//     year: "Year 3",
//     sales: 500,
//     revenue: 550,
//     profit: 140,
//   },
// ];
// <SalesRevenueProfitChart
//   data={salesRevenueProfitData}
// />

"use client";

import KPICards from "./KPICards";
import ProfitChart from "./ProfitChart";
import BusinessGrowthChart from "./BusinessGrowthChart";
import MarketPerformanceChart from "./MarketPerformanceChart";
import MarketShareChart from "./MarketShareChart";
import RevenueProfitChart from "./RevenueProfitChart";
import SalesRevenueProfitChart from "./SalesRevenueProfitChart";

const businessGrowthData = [
  { year: "Year 1", value: 100 },
  { year: "Year 2", value: 350 },
  { year: "Year 3", value: 900 },
];

const marketPerformanceData = [
  { year: "Year 1", value: 5 },
  { year: "Year 2", value: 12 },
  { year: "Year 3", value: 22 },
];

const marketShareData = [
  { name: "Leader 1", value: 45 },
  { name: "Leader 2", value: 25 },
  { name: "Leader 3", value: 15 },
  { name: "Others", value: 15 },
];

const revenueProfitData = [
  { year: "Year 1", revenue: 40, profit: -15 },
  { year: "Year 2", revenue: 180, profit: 20 },
  { year: "Year 3", revenue: 550, profit: 140 },
];

const salesRevenueProfitData = [
  { year: "Year 1", sales: 35, revenue: 40, profit: -15 },
  { year: "Year 2", sales: 160, revenue: 180, profit: 20 },
  { year: "Year 3", sales: 500, revenue: 550, profit: 140 },
];

export default function Dashboard({
  chartData,
}: {
  chartData: any;
}) {

  if (!chartData) return null;

  return (
    <div className="mt-10 space-y-8">

      <KPICards />

      <ProfitChart />

      <BusinessGrowthChart
        data={chartData.businessGrowth || []}
      />

      <MarketPerformanceChart
        data={chartData.marketPerformance || []}
      />

      <MarketShareChart
        data={chartData.marketShare || []}
      />

      <RevenueProfitChart
        data={chartData.revenueProfit || []}
      />

      <SalesRevenueProfitChart
        data={chartData.salesRevenueProfit || []}
      />

    </div>
  );
}
// export default function Dashboard() {
//   return (
//     <div className="mt-10 space-y-8">

//       <KPICards />

//       <ProfitChart />

//       <BusinessGrowthChart
//         data={businessGrowthData}
//       />

//       <MarketPerformanceChart
//         data={marketPerformanceData}
//       />

//       <MarketShareChart
//         data={marketShareData}
//       />

//       <RevenueProfitChart
//         data={revenueProfitData}
//       />

//       <SalesRevenueProfitChart
//         data={salesRevenueProfitData}
//       />

//     </div>
//   );
// }