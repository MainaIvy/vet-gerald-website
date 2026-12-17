from rest_framework import status, viewsets
from rest_framework.decorators import api_view, permission_classes, action
from rest_framework.permissions import AllowAny, BasePermission
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from django.utils import timezone

from .models import Service, AnimalProfile, Appointment, MedicalRecord
from .serializers import (
    ServiceSerializer,
    AnimalProfileSerializer,
    AnimalProfileWithRecordsSerializer,
    AppointmentSerializer,
    MedicalRecordSerializer,
)


class IsVet(BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.role == 'vet')


# -------------------- Services --------------------

@api_view(['GET'])
@permission_classes([AllowAny])
def service_list(request):
    services = Service.objects.filter(is_active=True)
    serializer = ServiceSerializer(services, many=True)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([IsVet])
def service_create(request):
    serializer = ServiceSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response(serializer.data, status=status.HTTP_201_CREATED)


@api_view(['PATCH', 'DELETE'])
@permission_classes([IsVet])
def service_detail(request, pk):
    service = get_object_or_404(Service, pk=pk)
    if request.method == 'DELETE':
        service.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
    serializer = ServiceSerializer(service, data=request.data, partial=True)
    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response(serializer.data)


# -------------------- Appointments --------------------

@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def appointment_list(request):
    if request.method == 'POST':
        serializer = AppointmentSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    user = request.user if request.user and request.user.is_authenticated else None
    if user and user.role == 'vet':
        appointments = Appointment.objects.all()
    elif user and user.role == 'client':
        appointments = Appointment.objects.filter(client=user)
    else:
        appointments = Appointment.objects.none()
    serializer = AppointmentSerializer(appointments, many=True)
    return Response(serializer.data)


@api_view(['PATCH'])
@permission_classes([IsVet])
def appointment_detail(request, pk):
    appointment = get_object_or_404(Appointment, pk=pk)
    serializer = AppointmentSerializer(appointment, data=request.data, partial=True)
    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response(serializer.data)


# -------------------- Animals --------------------

@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def animal_list(request):
    if request.method == 'POST':
        serializer = AnimalProfileSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    user = request.user if request.user and request.user.is_authenticated else None
    if user and user.role == 'vet':
        animals = AnimalProfile.objects.all()
    elif user and user.role == 'client':
        animals = AnimalProfile.objects.filter(owner=user)
    else:
        animals = AnimalProfile.objects.none()
    serializer = AnimalProfileWithRecordsSerializer(animals, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([AllowAny])
def animal_detail(request, pk):
    animal = get_object_or_404(AnimalProfile, pk=pk)
    serializer = AnimalProfileWithRecordsSerializer(animal)
    return Response(serializer.data)


# -------------------- Medical Records & Reminders --------------------

@api_view(['POST'])
@permission_classes([IsVet])
def record_create(request):
    serializer = MedicalRecordSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response(serializer.data, status=status.HTTP_201_CREATED)


@api_view(['GET'])
@permission_classes([IsVet])
def reminders(request):
    today = timezone.localdate()
    records = MedicalRecord.objects.filter(next_due_date__isnull=False, next_due_date__gte=today).select_related('animal')
    data = []
    for record in records:
        animal = record.animal
        phone = animal.owner_phone
        text = (
            f"Hi {animal.owner_name}, this is a reminder from your vet clinic. "
            f"{animal.name_or_tag} ({animal.animal_type}) is due for {record.reminder_type or 'a booster'} "
            f"on {record.next_due_date}. Please book a visit. Thank you!"
        )
        wa_url = f"https://wa.me/{phone}?text={text}" if phone else ''
        data.append({
            'id': record.id,
            'animal_id': animal.id,
            'animal_name': animal.name_or_tag,
            'animal_type': animal.animal_type,
            'owner_name': animal.owner_name,
            'owner_phone': phone,
            'reminder_type': record.reminder_type,
            'next_due_date': record.next_due_date,
            'diagnosis_or_procedure': record.diagnosis_or_procedure,
            'treatment_given': record.treatment_given,
            'whatsapp_url': wa_url,
        })
    data.sort(key=lambda x: x['next_due_date'])
    return Response(data)
