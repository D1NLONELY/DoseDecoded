# DoseDecoded Django - Local Setup Guide for Kali Linux

## Quick Start (Recommended)

### Step 1: Extract and Navigate to Project
\`\`\`bash
cd DoseDecoded
\`\`\`

### Step 2: Run the Setup Script
\`\`\`bash
chmod +x setup.sh
./setup.sh
\`\`\`

This script will:
- Check for Python 3 installation
- Create a virtual environment
- Install all dependencies
- Run database migrations

### Step 3: Start the Development Server
\`\`\`bash
source venv/bin/activate
python manage.py runserver
\`\`\`

### Step 4: Access the Application
Open your web browser and navigate to:
\`\`\`
http://127.0.0.1:8000/
\`\`\`

---

## Manual Setup (If Setup Script Fails)

### Step 1: Update System
\`\`\`bash
sudo apt update
sudo apt install python3 python3-pip python3-venv -y
\`\`\`

### Step 2: Navigate to Project Directory
\`\`\`bash
cd DoseDecoded
\`\`\`

### Step 3: Create Virtual Environment
\`\`\`bash
python3 -m venv venv
\`\`\`

### Step 4: Activate Virtual Environment
\`\`\`bash
source venv/bin/activate
\`\`\`

### Step 5: Upgrade Pip
\`\`\`bash
pip install --upgrade pip
\`\`\`

### Step 6: Install Dependencies
\`\`\`bash
pip install -r requirements.txt
\`\`\`

### Step 7: Run Migrations
\`\`\`bash
python manage.py migrate
\`\`\`

### Step 8: Create Superuser (Optional - for Admin Panel)
\`\`\`bash
python manage.py createsuperuser
\`\`\`
Follow the prompts to create an admin account.

### Step 9: Start Development Server
\`\`\`bash
python manage.py runserver
\`\`\`

### Step 10: Access the Application
Open your browser to: `http://127.0.0.1:8000/`

---

## Troubleshooting

### Port 8000 Already in Use
If port 8000 is already in use, run on a different port:
\`\`\`bash
python manage.py runserver 8080
\`\`\`
Then access: `http://127.0.0.1:8080/`

### Virtual Environment Issues
If you encounter venv issues, try:
\`\`\`bash
python3 -m venv --clear venv
source venv/bin/activate
pip install -r requirements.txt
\`\`\`

### Permission Denied on setup.sh
Make the script executable:
\`\`\`bash
chmod +x setup.sh
\`\`\`

### ModuleNotFoundError
Ensure your virtual environment is activated (you should see `(venv)` in your terminal):
\`\`\`bash
source venv/bin/activate
pip install -r requirements.txt
\`\`\`

### Database Issues
Reset the database:
\`\`\`bash
rm db.sqlite3
python manage.py migrate
\`\`\`

---

## Project Structure

\`\`\`
DoseDecoded/
├── dosedecoded/          # Project settings
│   ├── settings.py
│   ├── urls.py
│   ├── wsgi.py
│   └── asgi.py
├── core/                 # Core app
│   ├── views.py
│   ├── urls.py
│   └── migrations/
├── medicines/            # Medicines app
│   ├── views.py
│   ├── urls.py
│   ├── medicine_data.py
│   └── migrations/
├── templates/            # HTML templates
│   ├── base.html
│   ├── core/
│   └── medicines/
├── static/              # Static files (CSS, JS)
├── venv/               # Virtual environment (created during setup)
├── manage.py           # Django management script
├── requirements.txt    # Python dependencies
├── setup.sh           # Setup script
└── db.sqlite3         # Database (created during migration)
\`\`\`

---

## Working with the Application

### To Deactivate Virtual Environment
\`\`\`bash
deactivate
\`\`\`

### To Reactivate Virtual Environment Later
\`\`\`bash
cd DoseDecoded
source venv/bin/activate
python manage.py runserver
\`\`\`

### To Create a Superuser
\`\`\`bash
python manage.py createsuperuser
\`\`\`
Access admin panel at: `http://127.0.0.1:8000/admin/`

### To Reset the Database
\`\`\`bash
rm db.sqlite3
python manage.py migrate
\`\`\`

---

## System Requirements

- Kali Linux (64-bit)
- Python 3.8 or higher
- pip (Python package installer)
- At least 500 MB free disk space
- Internet connection (for initial dependency installation)

---

## Features

✓ Medical-themed browser interface
✓ Four-page navigation system
✓ Medication search functionality
✓ Side effects display with frequency indicators
✓ Detailed side effect information with research statistics
✓ Responsive design
✓ Educational disclaimers

---

## Notes

- This is an educational project
- Always include medical disclaimers
- Data is sourced from local database (not scraped)
- For production deployment, update SECRET_KEY and DEBUG settings
- Ensure proper firewall settings before deploying to a network

---

## Support

If you encounter issues:
1. Check that your virtual environment is activated
2. Verify all dependencies are installed: `pip list`
3. Check Django is installed: `python -m django --version`
4. Run migrations: `python manage.py migrate`
5. Review error messages carefully for specific issues
