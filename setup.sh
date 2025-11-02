#!/bin/bash

# DoseDecoded Django Project Setup Script for Kali Linux

echo "================================"
echo "DoseDecoded - Django Setup"
echo "================================"
echo ""

# Check if Python 3 is installed
if ! command -v python3 &> /dev/null; then
    echo "Python 3 is not installed. Installing..."
    sudo apt update
    sudo apt install python3 python3-pip python3-venv -y
fi

echo "✓ Python 3 is installed"
echo ""

# Create virtual environment
echo "Creating virtual environment..."
python3 -m venv venv
echo "✓ Virtual environment created"
echo ""

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate
echo "✓ Virtual environment activated"
echo ""

# Upgrade pip
echo "Upgrading pip..."
pip install --upgrade pip
echo "✓ Pip upgraded"
echo ""

# Install requirements
echo "Installing dependencies from requirements.txt..."
pip install -r requirements.txt
echo "✓ All dependencies installed"
echo ""

# Run migrations
echo "Running database migrations..."
python manage.py migrate
echo "✓ Database migrations complete"
echo ""

echo "================================"
echo "Setup Complete!"
echo "================================"
echo ""
echo "To start the development server, run:"
echo "  source venv/bin/activate"
echo "  python manage.py runserver"
echo ""
echo "Then open your browser to: http://127.0.0.1:8000/"
