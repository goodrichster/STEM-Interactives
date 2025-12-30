#!/usr/bin/env bash
set -e
echo "👉 Setting up and launching AP Statistics Prep (Vite + React + Tailwind)"
if ! command -v node >/dev/null 2>&1; then
  echo "ERROR: Node.js is required. Install Node 18+."
  exit 1
fi
if ! command -v npm >/dev/null 2>&1; then
  echo "ERROR: npm is required."
  exit 1
fi
npm install
npm run dev
