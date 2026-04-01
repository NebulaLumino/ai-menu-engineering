"use client";
import { useState } from "react";

function Page() {
  const [concept, setConcept] = useState("");const [cuisine, setCuisine] = useState("Any");const [margin, setMargin] = useState("70");const [guests, setGuests] = useState("50");const [season, setSeason] = useState("Year-Round");const [dietary, setDietary] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!concept.trim()) { setError("Please describe your restaurant concept."); return; }
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ concept, cuisine, margin, guests, season, dietary }),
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
    ? "px-8 py-3 rounded-lg font-semibold text-white bg-" + violet + "-700 cursor-not-allowed"
    : "px-8 py-3 rounded-lg font-semibold text-white bg-" + violet + "-600 hover:bg-" + violet + "-500 transition-all";

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className={"text-4xl font-bold mb-3 bg-gradient-to-r from-" + ${accent} + "-400 to-" + ${accent} + "-600 bg-clip-text text-transparent"}>
          AI Menu Engineering
        </h1>
        <p className="text-gray-400 text-sm">Optimize restaurant menus for profitability and guest appeal</p>
      </div>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-6">
      <h2 className="text-lg font-semibold mb-4 text-gray-200">Enter Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="md:col-span-2"><label className="block text-sm font-medium mb-1">Restaurant Type & Concept *</label><textarea value={concept} onChange={e => setConcept(e.target.value)} placeholder="e.g., farm-to-table bistro, fast-casual Mexican, fine dining Italian" rows={3} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-violet-500" /></div>
      <div><label className="block text-sm font-medium mb-1">Cuisine Type</label><select value={cuisine} onChange={e => setCuisine(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-violet-500"><option>Any</option><option>Italian</option><option>French</option><option>Japanese</option><option>Mexican</option><option>American</option><option>Indian</option><option>Chinese</option><option>Mediterranean</option></select></div>
      <div><label className="block text-sm font-medium mb-1">Target Margin %</label><select value={margin} onChange={e => setMargin(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-violet-500"><option>60</option><option>65</option><option>70</option><option>75</option><option>80</option></select></div>
      <div><label className="block text-sm font-medium mb-1">Guests/Day</label><select value={guests} onChange={e => setGuests(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-violet-500"><option>30</option><option>50</option><option>75</option><option>100</option><option>150</option></select></div>
      <div><label className="block text-sm font-medium mb-1">Season</label><select value={season} onChange={e => setSeason(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-violet-500"><option>Year-Round</option><option>Spring</option><option>Summer</option><option>Fall</option><option>Winter</option></select></div>
      <div className="md:col-span-2"><label className="block text-sm font-medium mb-1">Dietary Options</label><input type="text" value={dietary} onChange={e => setDietary(e.target.value)} placeholder="e.g., Vegetarian, Gluten-Free, Keto" className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-violet-500" /></div>
    </div>
    </div>
      <div className="flex justify-center mb-6">
        <button
          onClick={handleGenerate}
          disabled={loading}
          className={btnClass}
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </div>
      {error && (
        <div className="bg-red-900/30 border border-red-700 rounded-lg p-4 text-red-300 text-sm mb-6">
          {error}
        </div>
      )}
      {output && (
        <div className="bg-gray-800/70 border border-gray-700 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-200">Generated Output</h2>
          <pre className="text-gray-300 text-sm whitespace-pre-wrap">{output}</pre>
        </div>
      )}
    </main>
  );
}
export default Page;
