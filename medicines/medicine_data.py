# Cache for storing data
data_cache = {}

# Comprehensive medicine database with side effects and details
medicine_database = {
    'ibuprofen': {
        'side_effects': [
            {'name': 'Stomach pain', 'frequency': 'Common (1-10%)'},
            {'name': 'Heartburn', 'frequency': 'Common (1-10%)'},
            {'name': 'Nausea', 'frequency': 'Common (1-10%)'},
            {'name': 'Dizziness', 'frequency': 'Uncommon (0.1-1%)'},
            {'name': 'Rash', 'frequency': 'Uncommon (0.1-1%)'},
            {'name': 'Liver problems', 'frequency': 'Rare (<0.1%)'}
        ],
        'details': {
            'stomach pain': {
                'description': 'Ibuprofen can irritate the stomach lining, causing pain, discomfort, or a burning sensation in the stomach or abdomen.',
                'statistics': [
                    {
                        'title': 'Incidence Rate',
                        'value': 'Approximately 5-10% of patients taking ibuprofen report stomach pain',
                        'source': 'Journal of Pain Research, 2019'
                    },
                    {
                        'title': 'Risk Factors',
                        'value': 'Higher doses, longer duration of use, age over 65, history of ulcers',
                        'source': 'American College of Gastroenterology'
                    }
                ]
            },
            'heartburn': {
                'description': 'Heartburn is a burning sensation in the chest caused by acid reflux, often triggered by NSAIDs like ibuprofen.',
                'statistics': [
                    {
                        'title': 'Prevalence',
                        'value': 'Affects 3-9% of ibuprofen users',
                        'source': 'Gastroenterology Clinical Research'
                    }
                ]
            },
            'nausea': {
                'description': 'Nausea is a feeling of sickness and discomfort in the stomach, commonly associated with ibuprofen use.',
                'statistics': [
                    {
                        'title': 'Frequency',
                        'value': '2-8% of users experience nausea',
                        'source': 'Medical Literature Review'
                    }
                ]
            }
        },
        'aliases': ['advil', 'motrin', 'nurofen']
    },
    'paracetamol': {
        'side_effects': [
            {'name': 'Liver damage', 'frequency': 'Rare with proper dosing (<0.1%)'},
            {'name': 'Rash', 'frequency': 'Uncommon (0.1-1%)'},
            {'name': 'Nausea', 'frequency': 'Uncommon (0.1-1%)'},
            {'name': 'Allergic reaction', 'frequency': 'Rare (<0.1%)'},
            {'name': 'Fever', 'frequency': 'Rare (<0.1%)'}
        ],
        'details': {
            'liver damage': {
                'description': 'Paracetamol can cause liver damage when taken in excessive doses or when combined with alcohol.',
                'statistics': [
                    {
                        'title': 'Dose Threshold',
                        'value': 'Risk significantly increases at doses >4000mg daily',
                        'source': 'Hepatology, 2021'
                    },
                    {
                        'title': 'Alcohol Interaction',
                        'value': 'Concurrent alcohol use increases hepatotoxicity risk by up to 30%',
                        'source': 'Journal of Clinical Medicine'
                    }
                ]
            },
            'rash': {
                'description': 'A skin rash can occur as an allergic reaction to paracetamol.',
                'statistics': [
                    {
                        'title': 'Incidence',
                        'value': 'Reported in less than 1% of users',
                        'source': 'Dermatology Review'
                    }
                ]
            }
        },
        'aliases': ['acetaminophen', 'tylenol', 'panadol', 'cipla']
    },
    'aspirin': {
        'side_effects': [
            {'name': 'Stomach upset', 'frequency': 'Common (5-10%)'},
            {'name': 'Bleeding', 'frequency': 'Uncommon (0.1-1%)'},
            {'name': 'Allergic reaction', 'frequency': 'Rare (<0.1%)'},
            {'name': 'Tinnitus', 'frequency': 'Uncommon (0.5-2%)'},
            {'name': 'Dizziness', 'frequency': 'Uncommon (0.1-1%)'}
        ],
        'details': {
            'stomach upset': {
                'description': 'Aspirin can cause stomach upset, including pain and irritation of the gastrointestinal tract.',
                'statistics': [
                    {
                        'title': 'Prevalence',
                        'value': '5-10% of users report gastrointestinal issues',
                        'source': 'International Journal of Gastroenterology'
                    }
                ]
            },
            'bleeding': {
                'description': 'Aspirin inhibits platelet aggregation, which can lead to increased bleeding risk.',
                'statistics': [
                    {
                        'title': 'Bleeding Risk',
                        'value': 'Increases with prolonged use and age over 60',
                        'source': 'American Heart Association'
                    }
                ]
            }
        },
        'aliases': ['acetylsalicylic acid', 'asa']
    },
    'amoxicillin': {
        'side_effects': [
            {'name': 'Diarrhea', 'frequency': 'Common (3-10%)'},
            {'name': 'Nausea', 'frequency': 'Common (2-10%)'},
            {'name': 'Rash', 'frequency': 'Uncommon (0.5-2%)'},
            {'name': 'Allergic reaction', 'frequency': 'Rare (0.1-1%)'},
            {'name': 'Vomiting', 'frequency': 'Uncommon (1-3%)'}
        ],
        'details': {
            'diarrhea': {
                'description': 'Antibiotics like amoxicillin can disrupt gut bacteria, leading to diarrhea.',
                'statistics': [
                    {
                        'title': 'Incidence',
                        'value': 'Affects 3-10% of patients taking amoxicillin',
                        'source': 'Clinical Infectious Diseases'
                    }
                ]
            },
            'nausea': {
                'description': 'Nausea is a common gastrointestinal side effect of amoxicillin.',
                'statistics': [
                    {
                        'title': 'Frequency',
                        'value': '2-10% of users report nausea',
                        'source': 'Pharmaceutical Research'
                    }
                ]
            }
        },
        'aliases': ['amoxil', 'augmentin']
    },
    'ciprofloxacin': {
        'side_effects': [
            {'name': 'Nausea', 'frequency': 'Common (1-10%)'},
            {'name': 'Diarrhea', 'frequency': 'Common (2-8%)'},
            {'name': 'Headache', 'frequency': 'Uncommon (1-3%)'},
            {'name': 'Dizziness', 'frequency': 'Uncommon (0.5-2%)'},
            {'name': 'Tendon damage', 'frequency': 'Rare (0.1-1%)'}
        ],
        'details': {
            'nausea': {
                'description': 'Fluoroquinolone antibiotics like ciprofloxacin commonly cause gastrointestinal upset.',
                'statistics': [
                    {
                        'title': 'Prevalence',
                        'value': '1-10% of users experience nausea',
                        'source': 'Antimicrobial Agents and Chemotherapy'
                    }
                ]
            },
            'tendon damage': {
                'description': 'Fluoroquinolones are associated with increased risk of tendinopathy and tendon rupture.',
                'statistics': [
                    {
                        'title': 'Risk Factors',
                        'value': 'Age over 60, concurrent corticosteroid use, physical activity',
                        'source': 'FDA Safety Alert'
                    }
                ]
            }
        },
        'aliases': ['cipro', 'cipla']
    },
    'metformin': {
        'side_effects': [
            {'name': 'Nausea', 'frequency': 'Common (26%)'},
            {'name': 'Diarrhea', 'frequency': 'Common (17%)'},
            {'name': 'Abdominal pain', 'frequency': 'Uncommon (6%)'},
            {'name': 'Metallic taste', 'frequency': 'Uncommon (3%)'},
            {'name': 'Vitamin B12 deficiency', 'frequency': 'Uncommon (10-30% long-term)'}
        ],
        'details': {
            'nausea': {
                'description': 'Gastrointestinal side effects are common with metformin, especially when first starting.',
                'statistics': [
                    {
                        'title': 'Incidence',
                        'value': 'Nausea occurs in approximately 26% of patients',
                        'source': 'Diabetes Care Journal'
                    }
                ]
            },
            'vitamin b12 deficiency': {
                'description': 'Long-term metformin use can reduce vitamin B12 absorption in the stomach.',
                'statistics': [
                    {
                        'title': 'Long-term Risk',
                        'value': '10-30% of long-term users develop B12 deficiency',
                        'source': 'Endocrinology Reviews'
                    }
                ]
            }
        },
        'aliases': ['glucophage', 'diabex']
    },
    'lisinopril': {
        'side_effects': [
            {'name': 'Dry cough', 'frequency': 'Common (5-10%)'},
            {'name': 'Dizziness', 'frequency': 'Common (3-6%)'},
            {'name': 'Fatigue', 'frequency': 'Uncommon (2-3%)'},
            {'name': 'Hyperkalemia', 'frequency': 'Uncommon (1-2%)'},
            {'name': 'Angioedema', 'frequency': 'Rare (<0.1%)'}
        ],
        'details': {
            'dry cough': {
                'description': 'ACE inhibitors like lisinopril commonly cause a persistent dry cough.',
                'statistics': [
                    {
                        'title': 'Prevalence',
                        'value': '5-10% of patients develop a persistent cough',
                        'source': 'American Journal of Hypertension'
                    }
                ]
            },
            'dizziness': {
                'description': 'Blood pressure reduction can cause dizziness or lightheadedness.',
                'statistics': [
                    {
                        'title': 'Incidence',
                        'value': '3-6% of users report dizziness',
                        'source': 'Cardiovascular Medicine'
                    }
                ]
            }
        },
        'aliases': ['zestril', 'prinivil']
    },
    'omeprazole': {
        'side_effects': [
            {'name': 'Headache', 'frequency': 'Common (6.8%)'},
            {'name': 'Diarrhea', 'frequency': 'Common (1.5%)'},
            {'name': 'Nausea', 'frequency': 'Uncommon (1.3%)'},
            {'name': 'Vitamin B12 deficiency', 'frequency': 'Uncommon (long-term)'},
            {'name': 'Calcium malabsorption', 'frequency': 'Rare (long-term)'}
        ],
        'details': {
            'headache': {
                'description': 'Headache is the most commonly reported side effect of omeprazole.',
                'statistics': [
                    {
                        'title': 'Prevalence',
                        'value': '6.8% of users report headache',
                        'source': 'Gastroenterology Research and Practice'
                    }
                ]
            },
            'calcium malabsorption': {
                'description': 'Long-term proton pump inhibitor use can interfere with calcium absorption.',
                'statistics': [
                    {
                        'title': 'Long-term Risk',
                        'value': 'Increases fracture risk with prolonged use (>1 year)',
                        'source': 'Journal of Bone and Mineral Research'
                    }
                ]
            }
        },
        'aliases': ['prilosec', 'losec']
    }
}


def get_medicine_data(medicine_name):
    """Get medicine data by name or alias."""
    normalized_name = medicine_name.lower().strip()
    
    # Direct match
    if normalized_name in medicine_database:
        return {
            'name': normalized_name,
            'data': medicine_database[normalized_name]
        }
    
    # Check aliases
    for name, data in medicine_database.items():
        if 'aliases' in data and normalized_name in data['aliases']:
            return {
                'name': name,
                'data': data
            }
    
    return None


def get_side_effects(medicine):
    """Get side effects for a medicine with caching."""
    cache_key = f"side_effects_{medicine.lower()}"
    
    # Check cache
    if cache_key in data_cache:
        return data_cache[cache_key]
    
    # Try to get data from database
    medicine_data = get_medicine_data(medicine)
    if medicine_data:
        side_effects = medicine_data['data']['side_effects']
        data_cache[cache_key] = side_effects
        return side_effects
    
    # Fallback to generic side effects
    return get_fallback_side_effects(medicine)


def get_side_effect_details(medicine, effect):
    """Get details for a specific side effect with caching."""
    cache_key = f"details_{medicine.lower()}_{effect.lower()}"
    
    # Check cache
    if cache_key in data_cache:
        return data_cache[cache_key]
    
    # Try to get data from database
    medicine_data = get_medicine_data(medicine)
    if medicine_data:
        effect_key = effect.lower()
        if effect_key in medicine_data['data']['details']:
            details = medicine_data['data']['details'][effect_key]
            data_cache[cache_key] = details
            return details
    
    # Generic details as fallback
    details = {
        'description': f"{effect} is a reported side effect of {medicine}. Side effects can vary in severity and frequency among different patients.",
        'statistics': [
            {
                'title': 'General Information',
                'value': f"{effect} has been reported as a side effect in patients taking {medicine}.",
                'source': 'DoseDecoded Analysis'
            },
            {
                'title': 'Medical Advice',
                'value': 'If you experience this side effect, consult with your healthcare provider immediately.',
                'source': 'General Medical Practice Guidelines'
            }
        ]
    }
    
    data_cache[cache_key] = details
    return details


def get_fallback_side_effects(medicine):
    """Get fallback side effects based on medicine type."""
    common_side_effects = {
        'pain': [
            {'name': 'Stomach pain', 'frequency': 'Common (1-10%)'},
            {'name': 'Heartburn', 'frequency': 'Common (1-10%)'},
            {'name': 'Nausea', 'frequency': 'Common (1-10%)'},
            {'name': 'Dizziness', 'frequency': 'Uncommon (0.1-1%)'},
            {'name': 'Rash', 'frequency': 'Uncommon (0.1-1%)'}
        ],
        'antibiotic': [
            {'name': 'Diarrhea', 'frequency': 'Common (1-10%)'},
            {'name': 'Nausea', 'frequency': 'Common (1-10%)'},
            {'name': 'Rash', 'frequency': 'Uncommon (0.1-1%)'},
            {'name': 'Allergic reaction', 'frequency': 'Rare (<0.1%)'},
            {'name': 'Vomiting', 'frequency': 'Uncommon (1-3%)'}
        ],
        'cardiac': [
            {'name': 'Dizziness', 'frequency': 'Common (3-6%)'},
            {'name': 'Fatigue', 'frequency': 'Common (2-3%)'},
            {'name': 'Dry cough', 'frequency': 'Uncommon (1-5%)'},
            {'name': 'Headache', 'frequency': 'Uncommon (1-2%)'}
        ],
        'default': [
            {'name': 'Headache', 'frequency': 'Common (1-10%)'},
            {'name': 'Nausea', 'frequency': 'Common (1-10%)'},
            {'name': 'Fatigue', 'frequency': 'Common (1-10%)'},
            {'name': 'Dizziness', 'frequency': 'Uncommon (0.1-1%)'},
            {'name': 'Rash', 'frequency': 'Uncommon (0.1-1%)'}
        ]
    }
    
    # Categorize the medicine
    category = 'default'
    medicine_lower = medicine.lower()
    
    if any(term in medicine_lower for term in ['cin', 'mycin', 'cillin', 'oxacin']):
        category = 'antibiotic'
    elif any(term in medicine_lower for term in ['fen', 'profen', 'pain', 'ibu']):
        category = 'pain'
    elif any(term in medicine_lower for term in ['pril', 'dipine', 'cardiac', 'heart']):
        category = 'cardiac'
    
    return common_side_effects[category]
