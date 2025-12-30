import React, { useState } from "react";
import { phi, invPhi } from "./normalUtils";

/**
 * NormalPractice — generates random normal model practice Qs based on current μ, σ
 * Types:
 *  - Forward: Given x, compute P(X < x)
 *  - Reverse: Given percentile, compute cutoff x
 */

export default function NormalPractice({ mu, sigma }) {
  const [question, setQuestion] = useState(null);
  const [answer, setAnswer] = useState(null);
  const [show, setShow] = useState(false);

  function newQuestion() {
    setShow(false);
    const type = Math.random() < 0.5 ? "forward" : "reverse";
    if (type === "forward") {
      // pick x within mu ± 2σ
      const x = mu + (Math.random() * 4 - 2) * sigma;
      const z = (x - mu) / sigma;
      const p = phi(z);
      setQuestion(`If X ~ N(${mu.toFixed(1)}, ${sigma.toFixed(1)}), find P(X < ${x.toFixed(1)}).`);
      setAnswer(`z = ${(z).toFixed(2)}, so area ≈ ${(p*100).toFixed(2)}%`);
    } else {
      const pct = 50 + (Math.random()*40 - 20); // 30–70th
      const z = invPhi(pct/100);
      const x = mu + z*sigma;
      setQuestion(`If X ~ N(${mu.toFixed(1)}, ${sigma.toFixed(1)}), what value cuts off the ${pct.toFixed(1)}th percentile?`);
      setAnswer(`z ≈ ${z.toFixed(2)}, so x ≈ ${x.toFixed(2)}`);
    }
  }

  return (
    <div className="rounded-xl border bg-white p-4 shadow mt-4">
      <h4 className="text-base font-semibold">Practice Generator</h4>
      <p className="mt-1 text-sm text-gray-700">
        Generates random normal distribution questions based on the current μ and σ.
      </p>
      <button
        onClick={newQuestion}
        className="mt-3 rounded bg-sky-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-600"
      >
        New Question
      </button>
      {question && (
        <div className="mt-3 text-sm">
          <p className="font-medium">{question}</p>
          {show ? (
            <p className="mt-1 text-gray-700">Answer: {answer}</p>
          ) : (
            <button
              onClick={() => setShow(true)}
              className="mt-1 text-xs text-sky-700 underline"
            >
              Show Answer
            </button>
          )}
        </div>
      )}
    </div>
  );
}
