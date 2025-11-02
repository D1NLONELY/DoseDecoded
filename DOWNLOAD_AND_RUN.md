# DoseDecoded - Download and Run Guide

This guide walks you through downloading and running the DoseDecoded Django application on your Kali Linux system.

## Step 1: Download the Project

You have two options:

### Option A: Download as ZIP (Recommended)
1. Click the **three dots** (⋯) in the top-right corner of the Code Project
2. Select **"Download ZIP"**
3. Extract the ZIP file to your desired location:
   \`\`\`bash
   unzip DoseDecoded-main.zip
   cd DoseDecoded
   \`\`\`

### Option B: Clone from GitHub (If Available)
\`\`\`bash
git clone https://github.com/yourusername/DoseDecoded.git
cd DoseDecoded
\`\`\`

---

## Step 2: Verify You Have the Right Files

Make sure your directory contains these key files:
- `manage.py` - Django management script
- `requirements.txt` - Python dependencies
- `setup.sh` - Setup script
- `dosedecoded/` - Project folder
- `core/` - Core app folder
- `medicines/` - Medicines app folder
- `templates/` - HTML templates folder

If any are missing, extract the ZIP again.

---

## Step 3: Run the Setup Script (Easy Method)

This is the simplest way to get started:

\`\`\`bash
chmod +x setup.sh
./setup.sh
\`\`\`

The script will:
- ✓ Check for Python 3
- ✓ Create a virtual environment
- ✓ Install all dependencies
- ✓ Set up the database

**After setup completes**, proceed to Step 4.

---

## Step 4: Start the Server

### If You Used the Setup Script:
\`\`\`bash
source venv/bin/activate
python manage.py runserver
\`\`\`

### Manual Setup (If Setup Script Failed):

\`\`\`bash
# Create virtual environment
python3 -m venv venv

# Activate it
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Start server
python manage.py runserver
\`\`\`

---

## Step 5: Access the Application

Open your web browser and navigate to:
\`\`\`
http://127.0.0.1:8000/
\`\`\`

You should see the DoseDecoded title page!

---

## Troubleshooting

### "Command 'python3' not found"
Install Python 3:
\`\`\`bash
sudo apt update
sudo apt install python3 python3-pip python3-venv -y
\`\`\`

### "Permission denied" on setup.sh
Make it executable:
\`\`\`bash
chmod +x setup.sh
./setup.sh
\`\`\`

### Port 8000 Already in Use
Use a different port:
\`\`\`bash
python manage.py runserver 8080
# Access at: http://127.0.0.1:8080/
\`\`\`

### "ModuleNotFoundError: No module named 'django'"
Your virtual environment isn't activated. Run:
\`\`\`bash
source venv/bin/activate
pip install -r requirements.txt
\`\`\`

### Database Errors
Reset the database:
\`\`\`bash
rm db.sqlite3
python manage.py migrate
\`\`\`

---

## How to Stop the Server

Press **Ctrl + C** in your terminal.

---

## How to Run Again Later

Navigate to the project and run:

\`\`\`bash
cd DoseDecoded
source venv/bin/activate
python manage.py runserver
\`\`\`

---

## Testing the Application

Once running, try these:

1. **Home Page** - Click "Get Started"
2. **Search** - Try searching for "ibuprofen" or "paracetamol"
3. **Results** - Click on any side effect
4. **Details** - View the detailed information

All example medicines are built-in and work immediately.

---

## Important Notes

⚠️ **Educational Purpose**: This is an educational project. Always consult healthcare professionals for medical advice.

🔒 **Local Only**: By default, this runs on `localhost` and is not accessible from other computers.

📝 **First Time?**: If anything fails, check SETUP_INSTRUCTIONS.md for detailed troubleshooting.

---

## Project Files Overview

| File/Folder | Purpose |
|------------|---------|
| `manage.py` | Django management command |
| `requirements.txt` | Python package dependencies |
| `setup.sh` | Automated setup script |
| `dosedecoded/` | Main Django project settings |
| `core/` | Core application (home, search pages) |
| `medicines/` | Medicines app (results, details pages) |
| `templates/` | HTML templates for pages |
| `db.sqlite3` | Database (created automatically) |
| `venv/` | Virtual environment (created automatically) |

---

## Quick Reference

\`\`\`bash
# Navigate to project
cd DoseDecoded

# Activate virtual environment
source venv/bin/activate

# Deactivate when done
deactivate

# Start server
python manage.py runserver

# Create admin account
python manage.py createsuperuser

# Access admin panel
# http://127.0.0.1:8000/admin/

# Stop server
Ctrl + C

# Check Python version
python3 --version

# Check Django version
python -m django --version
\`\`\`

---

## Need Help?

1. Read `SETUP_INSTRUCTIONS.md` for detailed troubleshooting
2. Check `README.md` for project information
3. Ensure virtual environment is activated (you should see `(venv)` in terminal)
4. Verify all dependencies: `pip list`
5. Review the error message carefully

---

**You're all set! Enjoy DoseDecoded!** 🎉
