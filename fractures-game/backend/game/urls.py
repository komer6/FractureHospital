from django.urls import path
from . import views

urlpatterns = [
    path('generate-level/', views.generate_level, name='generate_level'),
    path('check/', views.check_answer, name='check_answer'),
    path('generate-comparison/', views.generate_comparison, name='generate_comparison'),
    path('check-comparison/', views.check_comparison, name='check_comparison'),
]
