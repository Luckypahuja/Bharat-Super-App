"use client";

import { useState } from "react";

export default function MarketPage() {
  const [product, setProduct] = useState("");
  const [city, setCity] = useState("");
  const [userType, setUserType] = useState("");
  const [sellerMode, setSellerMode] = useState("");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const generateMarketAnalysis = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/market", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          product,
          city,
          userType,
          sellerMode,
        }),
      });

      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Failed to generate analysis");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f7f8f5] p-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-slate-900">
          🛒 Market Buddy
        </h1>

        <p className="text-slate-500 mt-3">
          AI Powered Market Intelligence System
        </p>

        <div className="bg-white mt-10 p-8 rounded-3xl shadow">
          <div className="grid md:grid-cols-2 gap-5">
            <input
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              placeholder="Product"
              className="w-full p-4 border rounded-xl"
            />

            <select
              value={userType}
              onChange={(e) => {
                setUserType(e.target.value);
                setSellerMode("");
              }}
              className="w-full p-4 border rounded-xl"
            >
              <option value="">Select User Type</option>
              <option value="Buyer">Buyer</option>
              <option value="Seller">Seller</option>
            </select>

            {userType === "Seller" && (
              <select
                value={sellerMode}
                onChange={(e) => setSellerMode(e.target.value)}
                className="w-full p-4 border rounded-xl"
              >
                <option value="">Select Seller Mode</option>
                <option value="MARKET_SELLING">
                  Market Selling
                </option>
                <option value="WHOLESALE_BUYING">
                  Wholesale Buying
                </option>
              </select>
            )}

            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder={
                sellerMode === "WHOLESALE_BUYING"
                  ? "Region"
                  : "City / Region"
              }
              className="w-full p-4 border rounded-xl"
            />
          </div>

          <button
            onClick={generateMarketAnalysis}
            disabled={loading}
            className="mt-6 bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-xl"
          >
            {loading
              ? "Analyzing..."
              : "Generate Market Analysis"}
          </button>
        </div>

        {result && (
          <div className="grid md:grid-cols-2 gap-6 mt-10">

            {/* BUYER MODE */}

            {userType === "Buyer" && (
              <>
                <Card
                  title="💰 Current Price"
                  value={result.currentPrice}
                />

                <Card
                  title="📈 Price Prediction"
                  value={result.pricePrediction}
                />

                <Card
                  title="⏳ Buy Now Or Wait"
                  value={result.buyOrWait}
                />

                <Card
                  title="📉 Demand Level"
                  value={result.demandLevel}
                />

                <Card
                  title="🏪 Cheapest Market"
                  value={result.cheapestMarket}
                />

                <Card
                  title="📊 Price Trend"
                  value={result.priceTrend}
                />

                <div className="bg-white p-6 rounded-3xl shadow md:col-span-2">
                  <h3 className="font-bold text-xl">
                    🤖 AI Recommendation
                  </h3>

                  <p className="mt-3">
                    {result.aiRecommendation || "N/A"}
                  </p>
                </div>
              </>
            )}

            {/* SELLER → MARKET SELLING */}

            {userType === "Seller" &&
              sellerMode === "MARKET_SELLING" && (
                <>
                  <Card
                    title="📈 Highest Market Price"
                    value={result.highestMarketPrice}
                  />

                  <Card
                    title="📉 Lowest Market Price"
                    value={result.lowestMarketPrice}
                  />

                  <Card
                    title="📊 Average Market Price"
                    value={result.averageMarketPrice}
                  />

                  <Card
                    title="🛍 Retail Price"
                    value={result.retailPrice}
                  />

                  <Card
                    title="💹 Profit Margin"
                    value={result.profitMargin}
                  />

                  <Card
                    title="📈 Demand Forecast"
                    value={result.demandForecast}
                  />

                  <Card
                    title="🌎 Best City To Sell"
                    value={result.bestCityToSell}
                  />

                  <Card
                    title="🏬 Competitor Analysis"
                    value={result.competitorAnalysis}
                  />

                  <div className="bg-white p-6 rounded-3xl shadow md:col-span-2">
                    <h3 className="font-bold text-xl">
                      🚀 Seller Recommendation
                    </h3>

                    <p className="mt-3">
                      {result.sellerRecommendation ||
                        "N/A"}
                    </p>
                  </div>
                </>
              )}

            {/* SELLER → WHOLESALE BUYING */}

            {userType === "Seller" &&
              sellerMode === "WHOLESALE_BUYING" && (
                <>
                  <Card
                    title="📦 Lowest Wholesale Price"
                    value={result.lowestWholesalePrice}
                  />

                  <Card
                    title="📦 Highest Wholesale Price"
                    value={result.highestWholesalePrice}
                  />

                  <Card
                    title="📦 Average Wholesale Price"
                    value={result.averageWholesalePrice}
                  />

                  <Card
                    title="🏪 Best Wholesale Market"
                    value={result.bestWholesaleMarket}
                  />

                  <Card
                    title="💹 Profit Margin"
                    value={result.profitMargin}
                  />

                  <Card
                    title="📦 Recommended Stock"
                    value={result.recommendedStock}
                  />

                  <div className="bg-white p-6 rounded-3xl shadow md:col-span-2">
                    <h3 className="font-bold text-xl">
                      🚀 Seller Recommendation
                    </h3>

                    <p className="mt-3">
                      {result.sellerRecommendation ||
                        "N/A"}
                    </p>
                  </div>
                </>
              )}
          </div>
        )}
      </div>
    </main>
  );
}

function Card({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow">
      <h3 className="font-bold text-xl">{title}</h3>

      <p className="mt-3">
        {value || "N/A"}
      </p>
    </div>
  );
}