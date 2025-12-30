import React from "react";
import { Link } from "react-router-dom";
export default function Unit2(){
  return (<div className="min-h-screen bg-gray-50 text-gray-900">
    <header className="border-b bg-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
        <h1 className="text-xl font-bold">Unit 2: Exploring Two-Variable Data</h1>
        <Link to="/" className="text-sm text-sky-600 hover:underline">← Back</Link>
      </div>
    </header>
    <main className="mx-auto w-full max-w-5xl px-4 py-8"><p>Unit 2 content will go here.</p></main>
  </div>);}
