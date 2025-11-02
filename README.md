# DoseDecoded - Medication Side Effects Information Portal

A Django-based web application for exploring and understanding medication side effects through comprehensive data analysis.

## Features

- **Medical-Themed Interface**: Browser-like design with medical aesthetics
- **Medication Search**: Search for any medication by name
- **Side Effects Display**: View side effects with frequency indicators
- **Detailed Analysis**: Access research statistics and medical information
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Educational Focus**: Clear disclaimers about the educational nature of information

## Quick Start

### Automatic Setup
\`\`\`bash
chmod +x setup.sh
./setup.sh
python manage.py runserver
\`\`\`

### Manual Setup
\`\`\`bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
\`\`\`

Access at: `http://127.0.0.1:8000/`

## Requirements

- Python 3.8+
- Django 4.2.7
- Kali Linux 64-bit

See `requirements.txt` for complete dependencies.

## Project Structure

- `dosedecoded/` - Project configuration
- `core/` - Home and search pages
- `medicines/` - Medicine search results and details
- `templates/` - HTML templates
- `static/` - CSS and JavaScript files

## Documentation

See `SETUP_INSTRUCTIONS.md` for detailed setup guide and troubleshooting.

## Disclaimer

⚠️ This application is for educational purposes only. Always consult with healthcare professionals for medical advice.

## License

Educational Use Only

## Technologies

- Django 4.2.7
- Python 3
- Tailwind CSS
- BeautifulSoup4
- SQLite
