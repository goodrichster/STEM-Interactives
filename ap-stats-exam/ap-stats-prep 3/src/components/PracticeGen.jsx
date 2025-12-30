import React, { useMemo, useState } from "react";

/**
 * PracticeGen — auto-generates normal-model practice from μ and σ
 * Problem types:
 *  - P(X < a), P(X > a), P(a < X < b)
 *  - Percentile → x (find x at given percentile)
 *  - Cutoff → probability (e.g., find percentile of a given x)
 *
 * Features:
 *  - 'New problem' button randomizes parameters (centered on current μ, σ)
 *  - Exact answer via Φ (erf) with 3-decimal rounding
 *  - Hints: z-setup, diagram note, and final numeric
 */

function erf(x) {
  const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + p * ax);
  const y = 1 - (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t) * Math.exp(-ax * ax);
  return sign * y;
}
function phi(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }
function invPhi(p) {
  if (p <= 0 || p >= 1) { if (p === 0) return -Infinity; if (p === 1) return Infinity; throw new RangeError("p in (0,1)"); }
  const a=[-3.969683028665376e1,2.209460984245205e2,-2.759285104469687e2,1.383577518672690e2,-3.066479806614716e1,2.506628277459239e0];
  const b=[-5.447609879822406e1,1.615858368580409e2,-1.556989798598866e2,6.680131188771972e1,-1.328068155288572e1];
  const c=[-7.784894002430293e-3,-3.223964580411365e-1,-2.400758277161838e0,-2.549732539343734e0,4.374664141464968e0,2.938163982698783e0];
  const d=[7.784695709041462e-3,3.224671290700398e-1,2.445134137142996e0,3.754408661907416e0];
  const pl=0.02425, ph=1-pl; let q,r,x;
  if(p<pl){ q=Math.sqrt(-2*Math.log(p));
    x=((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5]; x/=((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1);
  } else if(p>ph){ q=Math.sqrt(-2*Math.log(1-p));
    x=-(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1);
  } else { q=p-0.5; r=q*q;
    x=(((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q;
    x/=(((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1);
  }
  const e = phi(x)-p; const u=e*Math.sqrt(2*Math.PI)*Math.exp(0.5*x*x); x = x - u/(1+0.5*x*u); return x;
}

function rnd(n, d=2){const p=10**d; return Math.round(n*p)/p;}
function rndi(a,b){ return Math.floor(Math.random()*(b-a+1))+a; }

export default function PracticeGen({ muDefault=0, sigmaDefault=2 }){
  const [mu, setMu] = useState(muDefault);
  const [sigma, setSigma] = useState(sigmaDefault);
  const [type, setType] = useState("left"); // left | right | between | percentile_to_x | x_to_percentile
  const [a, setA] = useState(muDefault);
  const [b, setB] = useState(muDefault+sigmaDefault);
  const [pct, setPct] = useState(90);
  const [show, setShow] = useState(false);

  function newProblem(){
    // randomize around current mu/sigma
    const m = rnd(mu + rndi(-3,3)*sigma*0.2, 2);
    const s = rnd(Math.max(0.5, sigma + rndi(-2,2)*0.2), 2);
    const low = m - 2.5*s, high = m + 2.5*s;
    const tOptions = ["left","right","between","percentile_to_x","x_to_percentile"];
    const t = tOptions[rndi(0,tOptions.length-1)];
    let na = rnd(low + Math.random()*(high-low),2);
    let nb = rnd(low + Math.random()*(high-low),2);
    if(na>nb){ const tmp=na; na=nb; nb=tmp;}
    setMu(m); setSigma(s); setType(t); setA(na); setB(nb); setPct(rndi(5,95)); setShow(false);
  }

  // compute solution
  const zA = (a - mu)/sigma;
  const zB = (b - mu)/sigma;
  let answer = null, steps = [];
  if(type==="left"){ answer = phi(zA); steps = [
    `Standardize: z = (a - μ)/σ = (${rnd(a,2)} - ${rnd(mu,2)})/${rnd(sigma,2)} = ${rnd(zA,3)}`,
    `Compute Φ(z): Φ(${rnd(zA,3)}) ≈ ${rnd(answer,4)} (area left of a)`
  ];}
  else if(type==="right"){ answer = 1-phi(zA); steps = [
    `Standardize: z = (a - μ)/σ = ${rnd(zA,3)}`,
    `P(X > a) = 1 - Φ(z) = 1 - Φ(${rnd(zA,3)}) ≈ ${rnd(answer,4)}`
  ];}
  else if(type==="between"){ const lo = Math.min(zA,zB), hi = Math.max(zA,zB);
    answer = phi(hi)-phi(lo); steps = [
      `z₁ = (a - μ)/σ = ${rnd(zA,3)},  z₂ = (b - μ)/σ = ${rnd(zB,3)}`,
      `P(a < X < b) = Φ(z₂) - Φ(z₁) ≈ ${rnd(phi(Math.max(zA,zB)),4)} - ${rnd(phi(Math.min(zA,zB)),4)} = ${rnd(answer,4)}`
    ];
  }
  else if(type==="percentile_to_x"){ const p = Math.min(0.9999, Math.max(0.0001, pct/100));
    const z = invPhi(p); const x = mu + z*sigma; answer = x; steps = [
      `Find z for p = ${rnd(p*100,2)}% → z ≈ ${rnd(z,3)}`,
      `Convert to x: x = μ + zσ = ${rnd(mu,2)} + ${rnd(z,3)}·${rnd(sigma,2)} = ${rnd(x,3)}`
    ];
  }
  else if(type==="x_to_percentile"){ const z = zA; const p = phi(z); answer = p; steps = [
    `z = (x - μ)/σ = ${rnd(z,3)}`,
    `Percentile = Φ(z) ≈ ${rnd(p,4)} → ${rnd(p*100,2)}%`
  ];}

  return (
    <div className="rounded-xl border bg-white p-4 shadow">
      <h4 className="text-base font-semibold">Generate Practice — Normal Model (Unit 1)</h4>
      <p className="mt-1 text-sm text-gray-700">Set μ and σ, choose a type, click <em>New problem</em>. Reveal hint/solution when ready.</p>

      <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-4">
        <label className="text-sm">
          <span className="block text-gray-700 font-medium">μ</span>
          <input type="number" step="0.1" value={mu} onChange={e=>setMu(parseFloat(e.target.value||0))}
                 className="mt-1 w-full rounded border px-2 py-1 font-mono"/>
        </label>
        <label className="text-sm">
          <span className="block text-gray-700 font-medium">σ</span>
          <input type="number" step="0.1" min="0.1" value={sigma} onChange={e=>setSigma(parseFloat(e.target.value||0.1))}
                 className="mt-1 w-full rounded border px-2 py-1 font-mono"/>
        </label>
        <label className="text-sm">
          <span className="block text-gray-700 font-medium">Type</span>
          <select className="mt-1 w-full rounded border px-2 py-1 text-sm" value={type} onChange={e=>setType(e.target.value)}>
            <option value="left">P(X &lt; a)</option>
            <option value="right">P(X &gt; a)</option>
            <option value="between">P(a &lt; X &lt; b)</option>
            <option value="percentile_to_x">Percentile → x</option>
            <option value="x_to_percentile">x → Percentile</option>
          </select>
        </label>
        <div className="flex items-end">
          <button onClick={newProblem} className="w-full rounded-lg border bg-gray-900 px-3 py-2 text-sm font-semibold text-white hover:opacity-90">
            New problem
          </button>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-3">
        {(type==="left" || type==="right" || type==="x_to_percentile") && (
          <label className="text-sm">
            <span className="block text-gray-700 font-medium">a (cutoff)</span>
            <input type="number" step="0.1" value={a} onChange={e=>setA(parseFloat(e.target.value||0))}
                   className="mt-1 w-full rounded border px-2 py-1 font-mono"/>
          </label>
        )}
        {type==="between" && (
          <>
            <label className="text-sm">
              <span className="block text-gray-700 font-medium">a (lower)</span>
              <input type="number" step="0.1" value={a} onChange={e=>setA(parseFloat(e.target.value||0))}
                     className="mt-1 w-full rounded border px-2 py-1 font-mono"/>
            </label>
            <label className="text-sm">
              <span className="block text-gray-700 font-medium">b (upper)</span>
              <input type="number" step="0.1" value={b} onChange={e=>setB(parseFloat(e.target.value||0))}
                     className="mt-1 w-full rounded border px-2 py-1 font-mono"/>
            </label>
          </>
        )}
        {type==="percentile_to_x" && (
          <label className="text-sm">
            <span className="block text-gray-700 font-medium">Percentile (0–100)</span>
            <input type="number" step="0.01" min="0.01" max="99.99" value={pct} onChange={e=>setPct(parseFloat(e.target.value||0))}
                   className="mt-1 w-full rounded border px-2 py-1 font-mono"/>
          </label>
        )}
      </div>

      <div className="mt-4 rounded-lg bg-gray-50 p-3">
        <div className="text-sm">
          <span className="font-semibold">Problem:</span>{" "}
          {type==="left" && <>If X ~ N(μ={rnd(mu,2)}, σ={rnd(sigma,2)}), find P(X &lt; a) for a = {rnd(a,2)}.</>}
          {type==="right" && <>If X ~ N(μ={rnd(mu,2)}, σ={rnd(sigma,2)}), find P(X &gt; a) for a = {rnd(a,2)}.</>}
          {type==="between" && <>If X ~ N(μ={rnd(mu,2)}, σ={rnd(sigma,2)}), find P({rnd(a,2)} &lt; X &lt; {rnd(b,2)}).</>}
          {type==="percentile_to_x" && <>If X ~ N(μ={rnd(mu,2)}, σ={rnd(sigma,2)}), find the x for the {rnd(pct,2)}th percentile.</>}
          {type==="x_to_percentile" && <>If X ~ N(μ={rnd(mu,2)}, σ={rnd(sigma,2)}), what percentile is x = {rnd(a,2)}?</>}
        </div>
        <button onClick={()=>setShow(s=>!s)} className="mt-2 rounded border px-3 py-1 text-sm font-semibold">
          {show ? "Hide" : "Show"} hint & solution
        </button>
        {show && (
          <div className="mt-2 space-y-1 text-sm text-gray-800">
            {steps.map((s,i)=>(<div key={i}>• {s}</div>))}
            <div className="font-semibold mt-1">
              {type==="percentile_to_x" ? <>Answer: x ≈ <span className="font-mono">{rnd(answer,3)}</span></>
               : type==="x_to_percentile" ? <>Answer: ≈ <span className="font-mono">{rnd(answer*100,2)}%</span></>
               : <>Answer: ≈ <span className="font-mono">{rnd(answer,4)}</span> ({rnd(answer*100,2)}%)</>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
