from rest_framework import viewsets, permissions
from .models import Tenant
from .serializers import TenantSerializer

class TenantViewSet(viewsets.ModelViewSet):
    queryset = Tenant.objects.all()
    serializer_class = TenantSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # Apenas superuser pode listar todos os tenants
        if self.request.user.is_superuser:
            return Tenant.objects.all()
        # Usuário normal só acessa o seu próprio tenant
        if hasattr(self.request.user, 'tenant') and self.request.user.tenant:
            return Tenant.objects.filter(id=self.request.user.tenant.id)
        return Tenant.objects.none()
