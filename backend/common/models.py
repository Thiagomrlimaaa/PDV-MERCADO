import uuid
from django.db import models

class TenantQuerySet(models.QuerySet):
    def active(self):
        return self.filter(is_deleted=False)

    def for_tenant(self, tenant):
        return self.filter(tenant=tenant, is_deleted=False)

class TenantManager(models.Manager):
    def get_queryset(self):
        return TenantQuerySet(self.model, using=self._db)

    def active(self):
        return self.get_queryset().active()

    def for_tenant(self, tenant):
        return self.get_queryset().for_tenant(tenant)

class TenantBaseModel(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    tenant = models.ForeignKey(
        'tenants.Tenant',
        on_delete=models.CASCADE,
        related_name="%(class)s_items",
        null=True,
        blank=True
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_deleted = models.BooleanField(default=False)

    objects = TenantManager()

    class Meta:
        abstract = True
