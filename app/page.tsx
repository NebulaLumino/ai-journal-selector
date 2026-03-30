"use client";

import { useState } from "react";

const ACCENT: [number, number, number] = [195, 70, 50];
const accentStyle = { color: `hsl(${ACCENT[0]}, ${ACCENT[1]}%, ${ACCENT[2]}%)` };
const accentBg = { backgroundColor: `hsl(${ACCENT[0]}, ${ACCENT[1]}%, ${ACCENT[2]}%)` };
const accentRing = { "--tw-ring-color": `hsl(${ACCENT[0]}, ${ACCENT[1]}%, ${ACCENT[2]}%)` } as React.CSSProperties;

export default function JournalSelectorPage() {
  const [contribution, setContribution] = useState("");
  const [audience, setAudience] = useState("");
  const [novelty, setNovelty] = useState("moderate");
  const [speed, setSpeed] = useState("standard");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contribution, audience, novelty, speed }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-gray-100">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6" style={accentBg}>
            <svg className="w-8 h-8 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold mb-3">Journal Selector & Impact Factor Analyzer</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Describe your paper to get ranked journal recommendations with impact factor estimates, fit scores, and acceptance odds.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 mb-10">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="contribution">
              Paper Contribution <span style={accentStyle}>*</span>
            </label>
            <textarea
              id="contribution"
              value={contribution}
              onChange={(e) => setContribution(e.target.value)}
              placeholder="Describe your paper's main contribution: What problem does it solve? What method does it introduce? What are the key findings? What field/discipline is it in?"
              required
              rows={5}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-opacity-60 transition-all resize-none"
              style={accentRing}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="audience">
              Target Audience <span className="text-gray-500 font-normal">(optional)</span>
            </label>
            <input
              id="audience"
              type="text"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              placeholder="e.g., Machine learning researchers, Clinical oncologists, Environmental scientists"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-opacity-60 transition-all"
              style={accentRing}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="novelty">
                Novelty Level
              </label>
              <select
                id="novelty"
                value={novelty}
                onChange={(e) => setNovelty(e.target.value)}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-gray-100 focus:outline-none focus:ring-2 focus:ring-opacity-60 transition-all"
                style={accentRing}
              >
                <option value="high">High (Paradigm-shifting)</option>
                <option value="moderate">Moderate (Incremental advance)</option>
                <option value="low">Low (Validation/Replication)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="speed">
                Review Speed Preference
              </label>
              <select
                id="speed"
                value={speed}
                onChange={(e) => setSpeed(e.target.value)}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-gray-100 focus:outline-none focus:ring-2 focus:ring-opacity-60 transition-all"
                style={accentRing}
              >
                <option value="standard">Standard (no rush)</option>
                <option value="faster">Faster (higher APC journals)</option>
                <option value="urgent">Urgent deadline</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 rounded-xl font-semibold text-gray-900 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed hover:brightness-110 active:brightness-95"
            style={accentBg}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Analyzing Journals...
              </span>
            ) : (
              "Find Best Journals"
            )}
          </button>
        </form>

        {error && (
          <div className="mb-8 p-4 bg-red-900/30 border border-red-800 rounded-xl text-red-300 text-sm">
            <strong>Error:</strong> {error}
          </div>
        )}

        {result && (
          <div className="bg-gray-800/60 border border-gray-700 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-700 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={accentBg} />
              <span className="text-sm font-medium text-gray-300">Journal Recommendations</span>
            </div>
            <div className="p-6">
              <div className="text-gray-200 whitespace-pre-wrap leading-relaxed">{result}</div>
            </div>
          </div>
        )}

        <p className="text-center text-gray-600 text-xs mt-10">
          AI-generated recommendations. Always verify journal impact factors, scope, and policies independently before submitting.
        </p>
      </div>
    </div>
  );
}
