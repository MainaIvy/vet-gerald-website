from django.db import models
from django.conf import settings


class Service(models.Model):
    CATEGORY_COMPANION = 'Companion Pets'
    CATEGORY_LIVESTOCK = 'Livestock & Farm'
    CATEGORY_EMERGENCY = 'Emergency & Surgery'
    CATEGORY_CHOICES = (
        (CATEGORY_COMPANION, 'Companion Pets'),
        (CATEGORY_LIVESTOCK, 'Livestock & Farm'),
        (CATEGORY_EMERGENCY, 'Emergency & Surgery'),
    )

    VISIT_CLINIC = 'Clinic Only'
    VISIT_MOBILE = 'Mobile / Farm Call'
    VISIT_BOTH = 'Both'
    VISIT_CHOICES = (
        (VISIT_CLINIC, 'In-Clinic Only'),
        (VISIT_MOBILE, 'Mobile / Farm Call'),
        (VISIT_BOTH, 'Both'),
    )

    name = models.CharField(max_length=200)
    category = models.CharField(max_length=30, choices=CATEGORY_CHOICES)
    visit_type = models.CharField(max_length=20, choices=VISIT_CHOICES, default=VISIT_CLINIC)
    description = models.TextField(blank=True)
    estimated_price_kes = models.PositiveIntegerField(default=0)
    duration_minutes = models.PositiveIntegerField(default=30)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['category', 'name']

    def __str__(self):
        return f'{self.name} ({self.category})'


class AnimalProfile(models.Model):
    TYPE_DOG = 'Dog'
    TYPE_CAT = 'Cat'
    TYPE_CATTLE = 'Cattle'
    TYPE_GOAT_SHEEP = 'Goat / Sheep'
    TYPE_POULTRY = 'Poultry'
    TYPE_OTHER = 'Other'
    TYPE_CHOICES = (
        (TYPE_DOG, 'Dog'),
        (TYPE_CAT, 'Cat'),
        (TYPE_CATTLE, 'Cattle'),
        (TYPE_GOAT_SHEEP, 'Goat / Sheep'),
        (TYPE_POULTRY, 'Poultry'),
        (TYPE_OTHER, 'Other'),
    )

    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name='animals',
    )
    owner_name = models.CharField(max_length=200)
    owner_phone = models.CharField(max_length=30)
    animal_type = models.CharField(max_length=20, choices=TYPE_CHOICES)
    name_or_tag = models.CharField(max_length=200, help_text='Pet name or herd/tag identifier')
    breed = models.CharField(max_length=100, blank=True)
    age_or_weight = models.CharField(max_length=50, blank=True)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name_or_tag} ({self.animal_type})'


class Appointment(models.Model):
    URGENCY_ROUTINE = 'Routine'
    URGENCY_URGENT = 'Urgent'
    URGENCY_EMERGENCY = 'Emergency'
    URGENCY_CHOICES = (
        (URGENCY_ROUTINE, 'Routine'),
        (URGENCY_URGENT, 'Urgent'),
        (URGENCY_EMERGENCY, 'Emergency'),
    )

    VISIT_CLINIC = 'In-Clinic'
    VISIT_MOBILE_HOUSE = 'Mobile House Call'
    VISIT_FARM = 'Farm Visit'
    VISIT_MODE_CHOICES = (
        (VISIT_CLINIC, 'In-Clinic'),
        (VISIT_MOBILE_HOUSE, 'Mobile House Call'),
        (VISIT_FARM, 'Farm Visit'),
    )

    STATUS_PENDING = 'Pending'
    STATUS_CONFIRMED = 'Confirmed'
    STATUS_COMPLETED = 'Completed'
    STATUS_CANCELLED = 'Cancelled'
    STATUS_CHOICES = (
        (STATUS_PENDING, 'Pending'),
        (STATUS_CONFIRMED, 'Confirmed'),
        (STATUS_COMPLETED, 'Completed'),
        (STATUS_CANCELLED, 'Cancelled'),
    )

    client = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name='appointments',
    )
    client_name = models.CharField(max_length=200)
    client_phone = models.CharField(max_length=30)
    animal_type = models.CharField(max_length=20)
    animal_name_or_tag = models.CharField(max_length=200)
    service = models.ForeignKey(
        'clinic.Service', on_delete=models.SET_NULL, null=True, blank=True, related_name='appointments'
    )
    visit_mode = models.CharField(max_length=20, choices=VISIT_MODE_CHOICES, default=VISIT_CLINIC)
    location_area = models.CharField(max_length=100, blank=True)
    preferred_date = models.DateField()
    preferred_time = models.CharField(max_length=20)
    urgency = models.CharField(max_length=10, choices=URGENCY_CHOICES, default=URGENCY_ROUTINE)
    symptoms_or_notes = models.TextField(blank=True)
    status = models.CharField(max_length=12, choices=STATUS_CHOICES, default=STATUS_PENDING)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.client_name} - {self.animal_name_or_tag} - {self.preferred_date} ({self.status})'


class MedicalRecord(models.Model):
    appointment = models.OneToOneField(
        'clinic.Appointment', on_delete=models.SET_NULL, null=True, blank=True, related_name='medical_record'
    )
    animal = models.ForeignKey('clinic.AnimalProfile', on_delete=models.CASCADE, related_name='medical_records')
    diagnosis_or_procedure = models.TextField()
    treatment_given = models.TextField()
    next_due_date = models.DateField(null=True, blank=True, help_text='Vaccine/deworming booster due date')
    reminder_type = models.CharField(max_length=100, blank=True)
    vet_notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'Record for {self.animal} on {self.created_at.date()}'
