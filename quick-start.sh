#!/bin/bash

# DoseDecoded Quick Start Script
# This script makes setup and running even easier

echo "╔════════════════════════════════╗"
echo "║     DoseDecoded - Quick Start   ║"
echo "╚════════════════════════════════╝"
echo ""

# Check if venv exists
if [ ! -d "venv" ]; then
    echo "📦 First time setup..."
    echo ""
    
    # Run setup
    if [ -f "setup.sh" ]; then
        chmod +x setup.sh
        ./setup.sh
    else
        echo "❌ Error: setup.sh not found!"
        exit 1
    fi
    echo ""
fi

# Activate venv
echo "🔧 Activating virtual environment..."
source venv/bin/activate

echo ""
echo "╔════════════════════════════════╗"
echo "║   Starting DoseDecoded Server   ║"
echo "╚════════════════════════════════╝"
echo ""
echo "🌐 Access the app at:"
echo "   http://127.0.0.1:8000/"
echo ""
echo "📝 Press Ctrl+C to stop the server"
echo ""

# Start server
python manage.py runserver
