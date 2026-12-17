from rest_framework import serializers
from .models import Service, AnimalProfile, Appointment, MedicalRecord


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = '__all__'


class AnimalProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = AnimalProfile
        fields = '__all__'


class AnimalProfileWithRecordsSerializer(serializers.ModelSerializer):
    medical_records = serializers.SerializerMethodField()

    class Meta:
        model = AnimalProfile
        fields = '__all__'

    def get_medical_records(self, obj):
        from .serializers import MedicalRecordSerializer
        records = obj.medical_records.all()
        return MedicalRecordSerializer(records, many=True).data


class AppointmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Appointment
        fields = '__all__'


class MedicalRecordSerializer(serializers.ModelSerializer):
    animal_name = serializers.CharField(source='animal.name_or_tag', read_only=True)
    animal_type = serializers.CharField(source='animal.animal_type', read_only=True)
    animal_name_or_tag = serializers.CharField(write_only=True, required=False)

    class Meta:
        model = MedicalRecord
        fields = ['id', 'appointment', 'animal', 'diagnosis_or_procedure', 'treatment_given', 'next_due_date', 'reminder_type', 'vet_notes', 'created_at', 'animal_name', 'animal_type', 'animal_name_or_tag']

    def create(self, validated_data):
        animal_name = validated_data.pop('animal_name_or_tag', None)
        animal = validated_data.get('animal')
        if animal_name and not animal:
            animal = AnimalProfile.objects.filter(name_or_tag__iexact=animal_name).first()
            if not animal:
                animal = AnimalProfile.objects.create(
                    owner=None,
                    owner_name='',
                    owner_phone='',
                    animal_type='Other',
                    name_or_tag=animal_name,
                )
            validated_data['animal'] = animal
        return super().create(validated_data)
