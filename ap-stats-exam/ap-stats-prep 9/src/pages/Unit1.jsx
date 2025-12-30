import React from "react";
import NormalSim from "../components/NormalSim.jsx";
import PracticeGen from "../components/PracticeGen.jsx";
import { Link } from "react-router-dom";

export default function Unit1(){
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b bg-white">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
          <h1 className="text-xl font-bold">Unit 1: Exploring One-Variable Data</h1>
          <Link to="/" className="text-sm text-sky-600 hover:underline">← Back to Units</Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl px-4 py-8 space-y-8">
                <section>
          <h2 className="text-2xl font-semibold mb-2">Foundations: Getting Started</h2>
          <ul className="list-disc pl-6 text-gray-800 space-y-1">
            <li><strong>Population</strong>: the entire group we want to study (e.g., all U.S. high school seniors).</li>
            <li><strong>Sample</strong>: a smaller group actually observed or measured.</li>
            <li><strong>Variable</strong>: a characteristic measured or observed (like height, income, or SAT score).</li>
            <li><strong>Data</strong>: the values of variables for each individual.</li>
            <li><strong>Quantitative data</strong>: numerical values where arithmetic makes sense (scores, times, weights).</li>
            <li><strong>Categorical data</strong>: labels or groups (favorite color, type of phone).</li>
            <li><strong>Distribution</strong>: describes how the values of a variable are spread out.</li>
            <li><strong>Mean (μ or x̄)</strong>: arithmetic average.</li>
            <li><strong>Median</strong>: the middle value when data are ordered.</li>
            <li><strong>Standard Deviation (σ or s)</strong>: average distance of values from the mean.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2">Key Concepts</h2>
          <p className="text-gray-700">When describing a distribution, examine its <strong>shape</strong>, <strong>center</strong>, <strong>spread</strong>, and <strong>outliers</strong>.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-2">Formulas</h2>
          <ul className="list-disc pl-6 text-gray-800 space-y-1">
            <li><strong>z‑score:</strong> z = (x − μ) / σ</li>
            <li><strong>Normal model:</strong> X ∼ N(μ, σ)</li>
            <li><strong>CDF:</strong> Φ(z) = P(Z ≤ z)</li>
          </ul>
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-2">Real World Example</h2>
          <p className="text-gray-700">SAT scores are roughly normal with μ = 1050 and σ = 210. What percent of students score above 1300?</p>
          <ol className="list-decimal pl-6 text-gray-700 space-y-1">
            <li>z = (1300−1050)/210 ≈ 1.19</li>
            <li>Φ(1.19) ≈ 0.883 → 88.3% ≤ 1300</li>
            <li>P(X > 1300) = 1−0.883 = 0.117 → 11.7%</li>
          </ol>
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-2">Interactive Simulation</h2>
          <div className="flex justify-center"><div className="w-full max-w-4xl"><NormalSim/></div></div>
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-2">Practice Generator</h2>
          <PracticeGen/>
        </section>
      </main>
    </div>
  );
}
