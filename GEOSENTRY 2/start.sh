#!/bin/bash
echo "Starting GEOSENTRY Backend..."
cd backend
source venv/bin/activate
uvicorn main:app --reload &
BACKEND_PID=$!

echo "Starting GEOSENTRY Frontend..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!

echo "================================================="
echo "GEOSENTRY is running!"
echo "Backend: http://localhost:8000"
echo "Frontend: http://localhost:5173"
echo "Press Ctrl+C to stop both servers."
echo "================================================="

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID

