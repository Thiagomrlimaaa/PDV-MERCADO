import uuid
from django.contrib.auth.models import AbstractUser
from django.db import models

class RoleChoices(models.TextChoices):
    OWNER = 'OWNER', 'Proprietário'
    ADMIN = 'ADMIN', 'Administrador'
    MANAGER = 'MANAGER', 'Gerente'
    CASHIER = 'CASHIER', 'Operador de Caixa'
    STOCKIST = 'STOCKIST', 'Estoquista'

class User(AbstractUser):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    tenant = models.ForeignKey(
        'tenants.Tenant',
        on_delete=models.CASCADE,
        related_name='users',
        null=True,
        blank=True
    )
    role = models.CharField(
        max_length=20,
        choices=RoleChoices.choices,
        default=RoleChoices.CASHIER,
        verbose_name="Perfil de Acesso"
    )
    phone = models.CharField(max_length=20, blank=True, default="")

    class Meta:
        verbose_name = "Usuário"
        verbose_name_plural = "Usuários"

    def __str__(self):
        return f"{self.username} ({self.get_role_display()})"
