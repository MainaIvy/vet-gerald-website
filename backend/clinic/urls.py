from django.urls import path
from . import views

urlpatterns = [
    # Services
    path('services/', views.service_list, name='service-list'),
    path('services/create/', views.service_create, name='service-create'),
    path('services/<int:pk>/', views.service_detail, name='service-detail'),

    # Appointments
    path('appointments/', views.appointment_list, name='appointment-list'),
    path('appointments/<int:pk>/', views.appointment_detail, name='appointment-detail'),

    # Animals
    path('animals/', views.animal_list, name='animal-list'),
    path('animals/<int:pk>/', views.animal_detail, name='animal-detail'),

    # Medical Records & Reminders
    path('records/', views.record_create, name='record-create'),
    path('reminders/', views.reminders, name='reminders'),
]
