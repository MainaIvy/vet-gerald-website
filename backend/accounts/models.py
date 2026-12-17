from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    ROLE_CLIENT = 'client'
    ROLE_VET = 'vet'
    ROLE_CHOICES = (
        (ROLE_CLIENT, 'Client'),
        (ROLE_VET, 'Vet'),
    )

    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default=ROLE_CLIENT)
    phone_number = models.CharField(max_length=20, blank=True, help_text='Kenyan format e.g. 2547XXXXXXXX')
    email = models.EmailField(unique=True, blank=True)

    USERNAME_FIELD = 'username'
    REQUIRED_FIELDS = ['email', 'role']

    def __str__(self):
        return f'{self.username} ({self.get_role_display()})'
