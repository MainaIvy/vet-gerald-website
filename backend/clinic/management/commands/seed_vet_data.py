from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from django.utils import timezone
from datetime import date, timedelta
from clinic.models import Service, AnimalProfile, Appointment, MedicalRecord

User = get_user_model()


class Command(BaseCommand):
    help = 'Seed realistic companion & livestock vet data, demo accounts, appointments, and reminders.'

    def handle(self, *args, **options):
        self.stdout.write(self.style.WARNING('Seeding vet clinic data...'))

        # ---- Services ----
        services = [
            # Companion Pets
            ('Puppy Vaccination (DHPPiL)', 'Companion Pets', 'Clinic Only',
             'Core puppy vaccination series covering distemper, hepatitis, parvo, parainfluenza, leptospirosis.', 2500, 30),
            ('Kitten Vaccination (FVRCP)', 'Companion Pets', 'Clinic Only',
             'Core kitten vaccination covering feline viral rhinotracheitis, calicivirus, panleukopenia.', 2500, 30),
            ('Rabies Vaccination', 'Companion Pets', 'Both',
             'Rabies vaccine for dogs and cats (legal requirement in many counties).', 1500, 20),
            ('Spay / Neuter Surgery', 'Companion Pets', 'Clinic Only',
             'Surgical sterilization for dogs and cats.', 8000, 90),
            ('Small Animal Consultation', 'Companion Pets', 'Both',
             'General wellness exam for dogs, cats, rabbits and small mammals.', 1200, 20),
            ('Deworming (Companion)', 'Companion Pets', 'Both',
             'Routine deworming for puppies, kittens and adult pets.', 800, 15),
            # Livestock & Farm
            ('Cattle / Goat Farm Herd Checkup', 'Livestock & Farm', 'Farm Visit',
             'On-farm herd health examination and pregnancy checks.', 3000, 60),
            ('Artificial Insemination (Cattle)', 'Livestock & Farm', 'Farm Visit',
             'AI service for dairy and beef cattle.', 2500, 45),
            ('Livestock Deworming & Tick Control', 'Livestock & Farm', 'Farm Visit',
             'Herd deworming and tick/infestation control for cattle, goats and sheep.', 2000, 45),
            ('Poultry Flock Health Visit', 'Livestock & Farm', 'Farm Visit',
             'Flock assessment, vaccination and disease screening for poultry.', 1500, 40),
            ('FMD / ECF Vaccination', 'Livestock & Farm', 'Farm Visit',
             'Foot-and-Mouth Disease and East Coast Fever vaccination for cattle.', 1800, 30),
            # Emergency & Surgery
            ('Emergency Mobile Call-out', 'Emergency & Surgery', 'Mobile / Farm Call',
             'Urgent emergency visit to your home or farm, any time.', 5000, 60),
            ('Emergency Surgery', 'Emergency & Surgery', 'Clinic Only',
             'Emergency surgical procedures at the clinic.', 12000, 120),
        ]
        created_services = []
        for name, category, visit_type, desc, price, duration in services:
            obj, _ = Service.objects.update_or_create(
                name=name,
                defaults={
                    'category': category,
                    'visit_type': visit_type,
                    'description': desc,
                    'estimated_price_kes': price,
                    'duration_minutes': duration,
                    'is_active': True,
                },
            )
            created_services.append(obj)

        # ---- Demo accounts ----
        vet, _ = User.objects.update_or_create(
            username='vet_jane',
            defaults={
                'email': 'vet.jane@vetclinic.co.ke',
                'role': User.ROLE_VET,
                'phone_number': '254712345678',
                'first_name': 'Jane',
                'last_name': 'Wanjiku',
            },
        )
        vet.set_password('vetpass123')
        vet.save()

        client, _ = User.objects.update_or_create(
            username='client_john',
            defaults={
                'email': 'john.kamau@example.com',
                'role': User.ROLE_CLIENT,
                'phone_number': '254722334455',
                'first_name': 'John',
                'last_name': 'Kamau',
            },
        )
        client.set_password('clientpass123')
        client.save()

        self.stdout.write(self.style.SUCCESS('Demo accounts:'))
        self.stdout.write('  Vet:      username=vet_jane   password=vetpass123')
        self.stdout.write('  Client:   username=client_john  password=clientpass123')

        # ---- Animals ----
        animal_dog, _ = AnimalProfile.objects.update_or_create(
            name_or_tag='Max',
            defaults={
                'owner': client,
                'owner_name': 'John Kamau',
                'owner_phone': '254722334455',
                'animal_type': 'Dog',
                'breed': 'Labrador',
                'age_or_weight': '3 years',
                'notes': 'Friendly, up to date on rabies.',
            },
        )
        animal_cat, _ = AnimalProfile.objects.update_or_create(
            name_or_tag='Misty',
            defaults={
                'owner': client,
                'owner_name': 'John Kamau',
                'owner_phone': '254722334455',
                'animal_type': 'Cat',
                'breed': 'Domestic Shorthair',
                'age_or_weight': '2 years',
                'notes': 'Indoor cat.',
            },
        )
        animal_cattle, _ = AnimalProfile.objects.update_or_create(
            name_or_tag='COW-042',
            defaults={
                'owner': client,
                'owner_name': 'John Kamau',
                'owner_phone': '254722334455',
                'animal_type': 'Cattle',
                'breed': 'Friesian',
                'age_or_weight': '450 kg',
                'notes': 'Dairy cow, milking herd.',
            },
        )

        # ---- Appointments ----
        svc_rabies = Service.objects.filter(name='Rabies Vaccination').first()
        svc_herd = Service.objects.filter(name='Cattle / Goat Farm Herd Checkup').first()
        svc_emergency = Service.objects.filter(name='Emergency Mobile Call-out').first()

        today = timezone.localdate()
        appt1, _ = Appointment.objects.update_or_create(
            client=client,
            client_name='John Kamau',
            client_phone='254722334455',
            animal_type='Dog',
            animal_name_or_tag='Max',
            defaults={
                'service': svc_rabies,
                'visit_mode': 'In-Clinic',
                'location_area': 'Westlands',
                'preferred_date': today + timedelta(days=2),
                'preferred_time': '10:00',
                'urgency': 'Routine',
                'symptoms_or_notes': 'Annual rabies booster.',
                'status': 'Pending',
            },
        )
        appt2, _ = Appointment.objects.update_or_create(
            client=client,
            client_name='John Kamau',
            client_phone='254722334455',
            animal_type='Cattle',
            animal_name_or_tag='COW-042',
            defaults={
                'service': svc_herd,
                'visit_mode': 'Farm Visit',
                'location_area': 'Kiambu',
                'preferred_date': today + timedelta(days=5),
                'preferred_time': '09:00',
                'urgency': 'Routine',
                'symptoms_or_notes': 'Herd checkup and pregnancy scan.',
                'status': 'Pending',
            },
        )
        appt3, _ = Appointment.objects.update_or_create(
            client=None,
            client_name='Grace Wanjala',
            client_phone='254700112233',
            animal_type='Cat',
            animal_name_or_tag='Misty',
            defaults={
                'service': svc_rabies,
                'visit_mode': 'Mobile House Call',
                'location_area': 'Karen',
                'preferred_date': today + timedelta(days=1),
                'preferred_time': '14:00',
                'urgency': 'Urgent',
                'symptoms_or_notes': 'Guest booking, cat rabies vaccine.',
                'status': 'Confirmed',
            },
        )

        # ---- Medical Records / Reminders ----
        rabies_service = Service.objects.filter(name='Rabies Vaccination').first()
        record1, _ = MedicalRecord.objects.update_or_create(
            animal=animal_dog,
            defaults={
                'appointment': appt1,
                'diagnosis_or_procedure': 'Rabies vaccination administered',
                'treatment_given': 'Rabies vaccine 1ml IM',
                'next_due_date': today + timedelta(days=300),
                'reminder_type': 'Rabies Booster',
                'vet_notes': 'Dog tolerated vaccine well.',
            },
        )
        record2, _ = MedicalRecord.objects.update_or_create(
            animal=animal_cattle,
            defaults={
                'appointment': appt2,
                'diagnosis_or_procedure': 'FMD / ECF vaccination',
                'treatment_given': 'FMD/ECF vaccine subcutaneous',
                'next_due_date': today + timedelta(days=120),
                'reminder_type': 'FMD / ECF Vaccine',
                'vet_notes': 'Herd vaccinated, no adverse reactions.',
            },
        )

        self.stdout.write(self.style.SUCCESS('Services, accounts, animals, appointments, and reminders seeded.'))
