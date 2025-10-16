#!/bin/bash

echo "🚀 Starting Coffee Shop Platform..."

# Function to check if a port is in use
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null ; then
        echo "⚠️  Port $1 is already in use"
        return 1
    else
        return 0
    fi
}

# Check if ports are available
echo "📋 Checking ports..."
if ! check_port 8084; then
    echo "❌ Backend port 8084 is busy"
    exit 1
fi

if ! check_port 5173; then
    echo "❌ Frontend port 5173 is busy"
    exit 1
fi

echo "✅ Ports are available"

# Start backend
echo "🔧 Starting backend server..."
cd backend
go run cmd/main.go &
BACKEND_PID=$!
cd ..

# Wait for backend to start
echo "⏳ Waiting for backend to start..."
sleep 3

# Test backend health
if curl -s http://localhost:8084/health > /dev/null; then
    echo "✅ Backend is running on http://localhost:8084"
else
    echo "❌ Backend failed to start"
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

# Start frontend
echo "🎨 Starting frontend server..."
npm run dev &
FRONTEND_PID=$!

# Wait for frontend to start
echo "⏳ Waiting for frontend to start..."
sleep 3

echo ""
echo "🎉 Coffee Shop Platform is ready!"
echo ""
echo "📱 Frontend: http://localhost:5173"
echo "🔧 Backend API: http://localhost:8084"
echo "🏥 Health Check: http://localhost:8084/health"
echo ""
echo "👤 Admin Credentials:"
echo "   Main Admin: admin / admin123"
echo "   Shop Admin: shopadmin / shop123"
echo ""
echo "📖 API Endpoints:"
echo "   Public Menu: http://localhost:8084/api/public/menu"
echo "   Categories: http://localhost:8084/api/public/categories"
echo "   Admin Login: http://localhost:8084/api/auth/shop-admin/login"
echo ""
echo "Press Ctrl+C to stop all servers"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Stopping servers..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo "✅ All servers stopped"
    exit 0
}

# Set trap to cleanup on exit
trap cleanup SIGINT SIGTERM

# Wait for user to stop
wait