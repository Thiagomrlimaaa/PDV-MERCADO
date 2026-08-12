import uuid
from django.db import models

class Tenant(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=255, verbose_name="Razão Social")
    trade_name = models.CharField(max_length=255, verbose_name="Nome Fantasia", blank=True, default="")
    document = models.CharField(max_length=20, unique=True, verbose_name="CNPJ/CPF")
    email = models.EmailField(verbose_name="E-mail de Contato")
    phone = models.CharField(max_length=20, verbose_name="Telefone", blank=True, default="")
    is_active = models.BooleanField(default=True, verbose_name="Ativo")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Tenant"
        verbose_name_plural = "Tenants"
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.trade_name or self.name} ({self.document})"
