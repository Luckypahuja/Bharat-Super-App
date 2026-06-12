"use client";

import { useState } from "react";

const ALLERGIES = [
  "Lactose",
  "Peanut",
  "Soy",
  "Gluten",
  "Egg",
  "Seafood",
  "Tree Nuts",
];

const CONDITIONS = [
  "Diabetes",
  "PCOS",
  "Thyroid",
  "Hypertension",
  "High Cholesterol",
];

export default function DietPage() {
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [goal, setGoal] = useState("Lose Weight");
  const [budget, setBudget] = useState("");

  const [dietType, setDietType] =
    useState("Vegetarian");

  const [activityLevel, setActivityLevel] =
    useState("Moderately Active");

  const [hasAllergy, setHasAllergy] =
    useState("No");

  const [allergies, setAllergies] = useState<
    string[]
  >([]);

  const [medicalConditions, setMedicalConditions] =
    useState<string[]>([]);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const toggleAllergy = (item: string) => {
    setAllergies((prev) =>
      prev.includes(item)
        ? prev.filter((i) => i !== item)
        : [...prev, item]
    );
  };

  const toggleCondition = (item: string) => {
    setMedicalConditions((prev) =>
      prev.includes(item)
        ? prev.filter((i) => i !== item)
        : [...prev, item]
    );
  };

  const generateDiet = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/diet", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          age,
          gender,
          weight,
          height,
          goal,
          budget,
          dietType,
          activityLevel,
          allergies:
            hasAllergy === "Yes" ? allergies : [],
          medicalConditions,
        }),
      });

      const data = await res.json();

      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Failed to generate diet");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-bold">
          🥗 Diet Buddy
        </h1>

        <p className="text-zinc-400 mt-3">
          AI Powered Personalized Nutrition Planner
        </p>

        <div className="bg-zinc-900 rounded-3xl p-8 mt-10 border border-zinc-800">

          <div className="grid md:grid-cols-2 gap-4">

            <input
              value={age}
              onChange={(e) =>
                setAge(e.target.value)
              }
              placeholder="Age"
              className="p-4 rounded-xl bg-zinc-950 border border-zinc-700"
            />

            <select
              value={gender}
              onChange={(e) =>
                setGender(e.target.value)
              }
              className="p-4 rounded-xl bg-zinc-950 border border-zinc-700"
            >
              <option value="">
                Select Gender
              </option>
              <option>Male</option>
              <option>Female</option>
            </select>

            <input
              value={weight}
              onChange={(e) =>
                setWeight(e.target.value)
              }
              placeholder="Weight (kg)"
              className="p-4 rounded-xl bg-zinc-950 border border-zinc-700"
            />

            <input
              value={height}
              onChange={(e) =>
                setHeight(e.target.value)
              }
              placeholder="Height (cm)"
              className="p-4 rounded-xl bg-zinc-950 border border-zinc-700"
            />

            <select
              value={goal}
              onChange={(e) =>
                setGoal(e.target.value)
              }
              className="p-4 rounded-xl bg-zinc-950 border border-zinc-700"
            >
              <option>Lose Weight</option>
              <option>Gain Weight</option>
              <option>Maintain Weight</option>
            </select>

            <input
              value={budget}
              onChange={(e) =>
                setBudget(e.target.value)
              }
              placeholder="Budget Per Day (₹)"
              className="p-4 rounded-xl bg-zinc-950 border border-zinc-700"
            />

            <select
              value={dietType}
              onChange={(e) =>
                setDietType(e.target.value)
              }
              className="p-4 rounded-xl bg-zinc-950 border border-zinc-700"
            >
              <option>Vegetarian</option>
              <option>Non Vegetarian</option>
              <option>Vegan</option>
              <option>Eggetarian</option>
            </select>

            <select
              value={activityLevel}
              onChange={(e) =>
                setActivityLevel(e.target.value)
              }
              className="p-4 rounded-xl bg-zinc-950 border border-zinc-700"
            >
              <option>Sedentary</option>
              <option>Lightly Active</option>
              <option>Moderately Active</option>
              <option>Very Active</option>
            </select>

          </div>

          <div className="mt-8">
            <h3 className="font-semibold mb-3">
              Any Allergies?
            </h3>

            <select
              value={hasAllergy}
              onChange={(e) =>
                setHasAllergy(e.target.value)
              }
              className="p-4 rounded-xl bg-zinc-950 border border-zinc-700"
            >
              <option>No</option>
              <option>Yes</option>
            </select>

            {hasAllergy === "Yes" && (
              <div className="flex flex-wrap gap-3 mt-4">
                {ALLERGIES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() =>
                      toggleAllergy(item)
                    }
                    className={`px-4 py-2 rounded-xl ${
                      allergies.includes(item)
                        ? "bg-red-600"
                        : "bg-zinc-800"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="mt-8">
            <h3 className="font-semibold mb-3">
              Medical Conditions
            </h3>

            <div className="flex flex-wrap gap-3">
              {CONDITIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() =>
                    toggleCondition(item)
                  }
                  className={`px-4 py-2 rounded-xl ${
                    medicalConditions.includes(
                      item
                    )
                      ? "bg-green-600"
                      : "bg-zinc-800"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={generateDiet}
            disabled={loading}
            className="mt-8 bg-green-600 hover:bg-green-700 px-8 py-4 rounded-xl font-semibold"
          >
            {loading
              ? "Generating..."
              : "Generate Diet Plan"}
          </button>
        </div>

        {result && (
          <div className="grid md:grid-cols-2 gap-6 mt-10">

            <Card
              title="📊 BMI"
              value={result.bmi}
            />

            <Card
              title="🏷 BMI Category"
              value={result.bmiCategory}
            />

            <Card
              title="💧 Water Intake"
              value={result.waterIntake}
            />

            <Card
              title="🔥 Daily Calories"
              value={result.dailyCalories}
            />

            <Card
              title="🥩 Daily Protein"
              value={result.dailyProtein}
            />

            <Card
              title="🍚 Daily Carbs"
              value={result.dailyCarbs}
            />

            <Card
              title="🥑 Daily Fat"
              value={result.dailyFat}
            />

            <Card
              title="🍳 Breakfast"
              value={result.breakfast}
            />

            <Card
              title="🍛 Lunch"
              value={result.lunch}
            />

            <Card
              title="🌙 Dinner"
              value={result.dinner}
            />

            <Card
              title="🥜 Snacks"
              value={result.snacks}
            />

            <Card
              title="🛒 Weekly Grocery List"
              value={
                result.weeklyGroceryList
              }
            />

            <Card
              title="💰 Weekly Cost"
              value={
                result.estimatedWeeklyCost
              }
            />

            <Card
              title="📈 Nutrition Summary"
              value={
                result.nutritionSummary
              }
            />

            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl md:col-span-2">
              <h3 className="font-bold text-xl">
                💡 Health Tips
              </h3>

              <p className="mt-3 text-zinc-300">
                {result.healthTips}
              </p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl md:col-span-2">
              <h3 className="font-bold text-xl">
                🤖 AI Recommendation
              </h3>

              <p className="mt-3 text-zinc-300">
                {result.aiRecommendation}
              </p>
            </div>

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
    <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
      <h3 className="font-bold text-xl">
        {title}
      </h3>

      <p className="mt-3 text-zinc-300 whitespace-pre-wrap">
        {value || "N/A"}
      </p>
    </div>
  );
}