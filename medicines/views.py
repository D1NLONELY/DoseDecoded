from django.shortcuts import render
from .medicine_data import get_side_effects, get_side_effect_details


def medicine_results(request, medicine):
    """Display side effects for a given medicine."""
    side_effects = get_side_effects(medicine)
    context = {
        'medicine': medicine,
        'side_effects': side_effects
    }
    return render(request, 'medicines/results.html', context)


def effect_details(request, medicine, effect):
    """Display detailed information about a specific side effect."""
    details = get_side_effect_details(medicine, effect)
    context = {
        'medicine': medicine,
        'effect': effect,
        'description': details['description'],
        'statistics': details['statistics']
    }
    return render(request, 'medicines/details.html', context)
