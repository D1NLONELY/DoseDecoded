from django.urls import path
from . import views

urlpatterns = [
    path('results/<str:medicine>/', views.medicine_results, name='medicine_results'),
    path('details/<str:medicine>/<str:effect>/', views.effect_details, name='effect_details'),
]
