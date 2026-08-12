from rest_framework import serializers
from .models import Tenant

class TenantSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tenant
        fields = ['id', 'name', 'trade_name', 'document', 'email', 'phone', 'is_active', 'created_at']
        read_only_fields = ['id', 'created_at']
