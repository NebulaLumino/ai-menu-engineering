"use client";
import { useState } from "react";

const ACCENT = "violet";

function Page() {
  const [numItems, setNumItems] = useState("20");
  const [cuisineType, setCuisineType] = useState("American");
  const [priceRange, setPriceRange] = useState("$$");
  const [targetCustomer, setTargetCustomer] = useState("");
  const [ingredientCosts, setIngredientCosts] = useState("");
  const [prepComplexity, setPrepComplexity] = useState("Medium");
  const [seasonality, setSeasonality] = useState("Year-Round");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!cuisineType.trim()) { setError("Please select a cuisine type."); return; }
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ numItems, cuisineType, priceRange, targetCustomer, ingredientCosts, prepComplexity, seasonality }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const btnClass = loading
    ? `px-8 py-3 rounded-lg font-semibold text-white bg-${ACCENT}-700 cursor-not-allowed`
    : `px-8 py-3 rounded-lg font-semibold text-white bg-${ACCENT}-600 hover:bg-${ACCENT}-500 transition-all`;

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className={`text-4xl font-bold mb-3 bg-gradient-to-r from-${ACCENT}-400 to-${ACCENT}-600 bg-clip-text text-transparent`}>
          AI Menu Engineering
        </h1>
        <p className="text-gray-400 text-sm">Generate restaurant menu engineering analysis and optimization reports</p>
      </div>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-200">Menu Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Number of Menu Items *</label>
            <select value={numItems} onChange={e => setNumItems(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-violet-500 text-gray-200">
              <option value="10">10 items</option>
              <option value="15">15 items</option>
              <option value="20">20 items</option>
              <option value="25">25 items</option>
              <option value="30">30 items</option>
              <option value="40">40+ items</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Cuisine Type *</label>
            <select value={cuisineType} onChange={e => setCuisineType(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-violet-500 text-gray-200">
              <option>American</option><option>Italian</option><option>French</option><option>Japanese</option><option>Korean</option><option>Mexican</option><option>Indian</option><option>Chinese</option><option>Mediterranean</option><option>Thai</option><option>Vietnamese</option><option>Spanish</option><option>Greek</option><option>Fusion</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Price Range</label>
            <select value={priceRange} onChange={e => setPriceRange(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-violet-500 text-gray-200">
              <option>$ (Budget)</option><option>$$ (Casual)</option><option>$$$ (Upscale)</option><option>$$$$ (Fine Dining)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Prep Complexity</label>
            <select value={prepComplexity} onChange={e => setPrepComplexity(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-violet-500 text-gray-200">
              <option>Simple</option><option>Medium</option><option>Complex</option><option>Expert</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Seasonality</label>
            <select value={seasonality} onChange={e => setSeasonality(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-violet-500 text-gray-200">
              <option>Year-Round</option><option>Spring-Summer</option><option>Fall-Winter</option><option>Seasonal Rotation</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Target Customer</label>
            <input type="text" value={targetCustomer} onChange={e => setTargetCustomer(e.target.value)} placeholder="e.g., Young professionals, families" className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-violet-500 text-gray-200" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1 text-gray-300">Ingredient Costs (optional)</label>
            <textarea value={ingredientCosts} onChange={e => setIngredientCosts(e.target.value)} placeholder="List main ingredients with approximate costs per portion, e.g., Salmon fillet $4.50, asparagus $1.20, lemon butter sauce $0.80" rows={3} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-violet-500 text-gray-200" />
          </div>
        </div>
      </div>
      <div className="flex justify-center mb-6">
        <button onClick={handleGenerate} disabled={loading} className={btnClass}>
          {loading ? "Generating..." : "Generate Menu Engineering Report"}
        </button>
      </div>
      {error && (
        <div className="bg-red-900/30 border border-red-700 rounded-lg p-4 text-red-300 text-sm mb-6">{error}</div>
      )}
      {output && (
        <div className="bg-gray-800/70 border border-gray-700 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-200">Menu Engineering Report</h2>
          <pre className="text-gray-300 text-sm whitespace-pre-wrap font-sans">{output}</pre>
        </div>
      )}
    </main>
  );
}
export default Page;
