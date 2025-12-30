import React, { useMemo, useState } from "react";

/**
 * NormalSim — interactive normal model visualizer
 * Features:
 * - Sliders: mean (μ), std dev (σ), x (and x2 for 'between' mode)
 * - Modes: shade LEFT, RIGHT, or BETWEEN two x-values
 * - Outputs: z-scores, shaded area (probability), Φ(z), 68–95–99.7 bands
 * - Tools: Percentile → z → x, and z → x (inverse lookups)
 * - Visual: SVG curve with shaded region
 */

// Error function approximation (Abramowitz & Stegun)
function erf(x) {
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + p * ax);
  const y =
    1 - (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t) * Math.exp(-ax * ax);
  return sign * y;
}

// Standard normal CDF using erf
function phi(z) {
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

// Acklam's inverse normal CDF approximation
function invPhi(p) {
  if (p <= 0 || p >= 1) {
    if (p === 0) return -Infinity;
    if (p === 1) return Infinity;
    throw new RangeError("p must be in (0,1)");
  }
  // Coefficients for central region
  const a = [
    -3.969683028665376e1,
    2.209460984245205e2,
    -2.759285104469687e2,
    1.383577518672690e2,
    -3.066479806614716e1,
    2.506628277459239e0,
  ];
  const b = [
    -5.447609879822406e1,
    1.615858368580409e2,
    -1.556989798598866e2,
    6.680131188771972e1,
    -1.328068155288572e1,
  ];
  // Coefficients for tails
  const c = [
    -7.784894002430293e-3,
    -3.223964580411365e-1,
    -2.400758277161838e0,
    -2.549732539343734e0,
    4.374664141464968e0,
    2.938163982698783e0,
  ];
  const d = [
    7.784695709041462e-3,
    3.224671290700398e-1,
    2.445134137142996e0,
    3.754408661907416e0,
  ];

  const plow = 0.02425, phigh = 1 - plow;
  let q, r, x;
  if (p < plow) {
    // lower tail
    q = Math.sqrt(-2 * Math.log(p));
    x =
      (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  } else if (phigh < p) {
    // upper tail
    q = Math.sqrt(-2 * Math.log(1 - p));
    x =
      -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  } else {
    // central region
    q = p - 0.5;
    r = q * q;
    x =
      (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q /
      (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  }
  // one iteration Halley refinement
  const e = phi(x) - p;
  const u = e * Math.sqrt(2 * Math.PI) * Math.exp(0.5 * x * x);
  x = x - u / (1 + 0.5 * x * u);
  return x;
}

// Normal pdf
function normalPDF(x, mu, sigma) {
  const c = 1 / (sigma * Math.sqrt(2 * Math.PI));
  const e = Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2));
  return c * e;
}

// Generate path for the normal curve in SVG coordinates
function generateCurve({ mu, sigma, xMin, xMax, width, height, margin }) {
  const steps = 320;
  const xs = Array.from(
    { length: steps },
    (_, i) => xMin + (i * (xMax - xMin)) / (steps - 1)
  );
  const ys = xs.map((x) => normalPDF(x, mu, sigma));

  const maxY = normalPDF(mu, mu, sigma);
  const plotW = width - 2 * margin;
  const plotH = height - 2 * margin;

  const X = (x) => margin + ((x - xMin) / (xMax - xMin)) * plotW;
  const Y = (y) => height - margin - (y / maxY) * plotH; // invert

  const d = xs
    .map((x, i) => `${i === 0 ? "M" : "L"} ${X(x).toFixed(2)} ${Y(ys[i]).toFixed(2)}`)
    .join(" ");

  return { d, X, Y, xs, ys, maxY };
}

import NormalPractice from './NormalPractice.jsx';

export default function NormalSim() {
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(2);
  const [x1, setX1] = useState(0);
  const [x2, setX2] = useState(1); // for between
  const [mode, setMode] = useState("left"); // left | right | between

  // dynamic bounds ~ mu ± 4σ
  const xMin = mu - 4 * sigma;
  const xMax = mu + 4 * sigma;

  // keep sliders inside bounds
  const clamp = (v) => Math.max(xMin, Math.min(xMax, v));
  const _x1 = clamp(x1);
  const _x2 = clamp(x2);

  const z1 = (_x1 - mu) / sigma;
  const z2 = (_x2 - mu) / sigma;

  // Probabilities
  const pLeft = phi(z1);
  const pRight = 1 - phi(z1);
  const pBetween = Math.abs(phi(Math.max(z1, z2)) - phi(Math.min(z1, z2)));
  const shadedP = mode === "left" ? pLeft : mode === "right" ? pRight : pBetween;

  const width = 680,
    height = 260,
    margin = 28;
  const { d, X, Y, xs, ys } = useMemo(
    () => generateCurve({ mu, sigma, xMin, xMax, width, height, margin }),
    [mu, sigma]
  );

  const ticks = [
    mu - 3 * sigma,
    mu - 2 * sigma,
    mu - 1 * sigma,
    mu,
    mu + 1 * sigma,
    mu + 2 * sigma,
    mu + 3 * sigma,
  ];

  // shading polygon points
  function shadePath() {
    let region;
    if (mode === "left") {
      region = xs.filter((t) => t <= _x1);
    } else if (mode === "right") {
      region = xs.filter((t) => t >= _x1);
    } else {
      const a = Math.min(_x1, _x2);
      const b = Math.max(_x1, _x2);
      region = xs.filter((t) => t >= a && t <= b);
    }
    if (region.length < 2) return "";
    const upper = region.map((x) => `${X(x).toFixed(2)} ${Y(normalPDF(x, mu, sigma)).toFixed(2)}`).join(" ");
    // close down to baseline
    const start = `${X(region[0]).toFixed(2)} ${Y(0).toFixed(2)}`;
    const end = `${X(region[region.length - 1]).toFixed(2)} ${Y(0).toFixed(2)}`;
    return `M ${start} L ${upper} L ${end} Z`;
  }

  // Inverse tools
  const [pct, setPct] = useState(84); // percentile 0-100
  let pctClamped = Math.max(0.01, Math.min(99.99, pct));
  const p = pctClamped / 100;
  const zFromPct = invPhi(p);
  const xFromPct = mu + zFromPct * sigma;

  const [zIn, setZIn] = useState(1);
  const xFromZ = mu + zIn * sigma;

  return (
    <div className="rounded-xl border bg-white p-4 shadow">
      <h4 className="text-base font-semibold">Interactive Simulation — Normal Model</h4>
      <p className="mt-1 text-sm text-gray-700">
        Adjust <strong>μ</strong>, <strong>σ</strong>, and choose a shading mode. See z-scores and the shaded probability.
      </p>

      {/* Controls */}
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        <label className="text-sm">
          <span className="block text-gray-700 font-medium">
            Mean μ: <span className="font-mono">{mu.toFixed(2)}</span>
          </span>
          <input
            className="mt-1 w-full"
            type="range"
            min={-10}
            max={10}
            step={0.1}
            value={mu}
            onChange={(e) => setMu(parseFloat(e.target.value))}
          />
        </label>
        <label className="text-sm">
          <span className="block text-gray-700 font-medium">
            Std Dev σ: <span className="font-mono">{sigma.toFixed(2)}</span>
          </span>
          <input
            className="mt-1 w-full"
            type="range"
            min={0.5}
            max={10}
            step={0.1}
            value={sigma}
            onChange={(e) => setSigma(parseFloat(e.target.value))}
          />
        </label>
        <label className="text-sm">
          <span className="block text-gray-700 font-medium">Shade mode</span>
          <select
            className="mt-1 w-full rounded border px-2 py-1 text-sm"
            value={mode}
            onChange={(e) => setMode(e.target.value)}
          >
            <option value="left">Left of x</option>
            <option value="right">Right of x</option>
            <option value="between">Between x₁ and x₂</option>
          </select>
        </label>
      </div>

      {/* X sliders */}
      <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
        <label className="text-sm">
          <span className="block text-gray-700 font-medium">
            {mode === "between" ? "x₁" : "x"}:{" "}
            <span className="font-mono">{_x1.toFixed(2)}</span> (z ={" "}
            <span className="font-mono">{((_x1 - mu) / sigma).toFixed(2)}</span>)
          </span>
          <input
            className="mt-1 w-full"
            type="range"
            min={xMin}
            max={xMax}
            step={0.1}
            value={_x1}
            onChange={(e) => setX1(parseFloat(e.target.value))}
          />
        </label>
        {mode === "between" && (
          <label className="text-sm">
            <span className="block text-gray-700 font-medium">
              x₂: <span className="font-mono">{_x2.toFixed(2)}</span> (z ={" "}
              <span className="font-mono">{((_x2 - mu) / sigma).toFixed(2)}</span>)
            </span>
            <input
              className="mt-1 w-full"
              type="range"
              min={xMin}
              max={xMax}
              step={0.1}
              value={_x2}
              onChange={(e) => setX2(parseFloat(e.target.value))}
            />
          </label>
        )}
      </div>

      {/* KPI cards */}
      <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="rounded-lg bg-gray-50 p-3">
          <div className="text-xs uppercase text-gray-500">shaded probability</div>
          <div className="text-lg font-semibold font-mono">{(shadedP * 100).toFixed(2)}%</div>
        </div>
        <div className="rounded-lg bg-gray-50 p-3">
          <div className="text-xs uppercase text-gray-500">Φ(z) at x</div>
          <div className="text-lg font-semibold font-mono">{(phi(z1) * 100).toFixed(2)}%</div>
        </div>
        <div className="rounded-lg bg-gray-50 p-3">
          <div className="text-xs uppercase text-gray-500">68–95–99.7</div>
          <div className="text-sm font-mono">
            [{(mu - sigma).toFixed(1)}, {(mu + sigma).toFixed(1)}] ≈ 68%<br />
            [{(mu - 2 * sigma).toFixed(1)}, {(mu + 2 * sigma).toFixed(1)}] ≈ 95%<br />
            [{(mu - 3 * sigma).toFixed(1)}, {(mu + 3 * sigma).toFixed(1)}] ≈ 99.7%
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="mt-4 overflow-x-auto">
        <svg width={680} height={260} role="img" aria-label="Normal curve">
          {/* Axes */}
          <line x1={28} y1={260 - 28} x2={680 - 28} y2={260 - 28} stroke="#cbd5e1" />
          <path d={d} fill="none" stroke="#0ea5e9" strokeWidth="2" />

          {/* Shaded region */}
          <path d={shadePath()} fill="rgba(14,165,233,0.18)" stroke="none" />

          {/* vertical markers */}
          <line
            x1={28 + ((_x1 - (mu - 4 * sigma)) / (8 * sigma)) * (680 - 56)}
            y1={260 - 28}
            y2={28}
            stroke="#1f2937"
            strokeDasharray="4 4"
          />
          {mode === "between" && (
            <line
              x1={28 + ((_x2 - (mu - 4 * sigma)) / (8 * sigma)) * (680 - 56)}
              y1={260 - 28}
              y2={28}
              stroke="#1f2937"
              strokeDasharray="4 4"
            />
          )}

          {/* tick marks at μ ± kσ */}
          {ticks.map((tx, idx) => {
            const Xs = (xx) =>
              28 + ((xx - (mu - 4 * sigma)) / (8 * sigma)) * (680 - 56);
            const xpix = Xs(tx);
            return (
              <g key={idx}>
                <line x1={xpix} y1={260 - 28} x2={xpix} y2={260 - 24} stroke="#475569" />
                <text x={xpix} y={260 - 8} fontSize="10" textAnchor="middle" fill="#475569">
                  {idx === 3 ? "μ" : `${idx < 3 ? "-" : ""}${Math.abs(idx - 3)}σ`}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Inverse tools */}
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-lg bg-gray-50 p-3">
          <div className="text-sm font-semibold">Percentile → z → x</div>
          <label className="mt-2 block text-sm">
            Percentile (0–100):{" "}
            <input
              type="number"
              min="0.01"
              max="99.99"
              step="0.01"
              value={pct}
              onChange={(e) => setPct(parseFloat(e.target.value || 0))}
              className="ml-2 w-28 rounded border px-2 py-1 font-mono"
            />
          </label>
          <div className="mt-2 text-sm">
            z ≈ <span className="font-mono">{zFromPct.toFixed(3)}</span>, &nbsp; x ≈{" "}
            <span className="font-mono">{xFromPct.toFixed(3)}</span>
          </div>
        </div>
        <div className="rounded-lg bg-gray-50 p-3">
          <div className="text-sm font-semibold">z → x</div>
          <label className="mt-2 block text-sm">
            z:{" "}
            <input
              type="number"
              step="0.01"
              value={zIn}
              onChange={(e) => setZIn(parseFloat(e.target.value || 0))}
              className="ml-2 w-28 rounded border px-2 py-1 font-mono"
            />
          </label>
          <div className="mt-2 text-sm">
            x ≈ <span className="font-mono">{xFromZ.toFixed(3)}</span>
          </div>
        </div>
      </div>

      <details className="mt-3 rounded-lg bg-gray-50 p-3">
        <summary className="cursor-pointer text-sm font-semibold">How to read this</summary>
        <ul className="mt-2 list-disc pl-5 text-sm text-gray-700 space-y-1">
          <li><strong>z</strong> tells how many standard deviations x is from μ.</li>
          <li><strong>Φ(z)</strong> is the area to the left of x under the curve (standard normal percentile).</li>
          <li>Use 68–95–99.7 for quick mental estimates when data are roughly normal.</li>
          <li>Percentile tool lets you go from a rank to a raw score given μ, σ.</li>
        </ul>
      </details>
          <NormalPractice mu={mu} sigma={sigma} />
    </div>
  );
}
