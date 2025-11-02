#!/bin/bash

# DoseDecoded - Django Development Server Startup Script

echo "======================================"
echo "    DoseDecoded - Django Setup"
echo "======================================"

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate

# Install requirements
echo "Installing dependencies..."
pip install -r requirements.txt

# Run migrations
echo "Running database migrations..."
python manage.py migrate

# Create superuser prompt (optional)
echo ""
echo "======================================"
echo "Setup complete!"
echo "======================================"
echo ""
echo "To create an admin account, run:"
echo "  python manage.py createsuperuser"
echo ""
echo "Starting development server..."
echo "Access the application at: http://127.0.0.1:8000"
echo ""
python manage.py runserver
