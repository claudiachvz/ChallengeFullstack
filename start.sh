#!/usr/bin/env bash
set -e
ROOT_DIR=$(pwd)

echo "Installing backend dependencies..."
cd "${ROOT_DIR}/backend"
npm install

echo "Initializing database schema..."
node src/sync.js || true

echo "Starting backend on port 3000..."
nohup npm start > backend.log 2>&1 &

echo "Installing frontend dependencies..."
cd "${ROOT_DIR}/frontend"
npm install

echo "Starting frontend dev server on 5173..."
nohup npm run dev > frontend.log 2>&1 &

echo "Both servers started. Backend: http://localhost:3000, Frontend: http://localhost:5173"
