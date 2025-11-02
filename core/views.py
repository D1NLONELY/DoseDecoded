from django.shortcuts import render, redirect


def home(request):
    """Render the home page with DoseDecoded title and disclaimer."""
    return render(request, 'core/home.html')


def search(request):
    """Handle medicine search page and form submission."""
    if request.method == 'POST':
        medicine = request.POST.get('medicine', '').lower().strip()
        if medicine:
            return redirect('medicine_results', medicine=medicine)
    return render(request, 'core/search.html')
