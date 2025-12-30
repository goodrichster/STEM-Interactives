import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Unit1 from "./pages/Unit1.jsx";
import Unit2 from "./pages/Unit2.jsx";

const units = [
  {id:1, title:"Exploring One-Variable Data", path:"/unit/1"},
  {id:2, title:"Exploring Two-Variable Data", path:"/unit/2"}
];

function Home(){
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-sky-500" aria-hidden />
            <h1 className="text-xl font-bold tracking-tight">AP Statistics Prep</h1>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold mb-6">Units</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {units.map(u=>(
            <Link key={u.id} to={u.path} className="rounded-2xl border bg-white p-5 shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold">{u.id}. {u.title}</h3>
              <p className="text-sm text-sky-600 mt-1">Open full page →</p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

export default function App(){
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/unit/1" element={<Unit1/>}/>
        <Route path="/unit/2" element={<Unit2/>}/>
      </Routes>
    </Router>
  );
}
