from django.db import transaction
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from apps.tenants.models import Tenant
from .models import User, RoleChoices

class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token['username'] = user.username
        token['email'] = user.email
        token['role'] = user.role
        token['tenant_id'] = str(user.tenant.id) if user.tenant else None
        return token

class UserSerializer(serializers.ModelSerializer):
    tenant_name = serializers.ReadOnlyField(source='tenant.name')

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'phone', 'role', 'tenant', 'tenant_name', 'is_active']
        read_only_fields = ['id']

class TenantRegisterSerializer(serializers.Serializer):
    company_name = serializers.CharField(max_length=255)
    trade_name = serializers.CharField(max_length=255, required=False, allow_blank=True)
    document = serializers.CharField(max_length=20)
    company_email = serializers.EmailField()
    company_phone = serializers.CharField(max_length=20, required=False, allow_blank=True)

    username = serializers.CharField(max_length=150)
    user_email = serializers.EmailField()
    password = serializers.CharField(write_only=True, min_length=6)
    first_name = serializers.CharField(max_length=150, required=False, allow_blank=True)
    last_name = serializers.CharField(max_length=150, required=False, allow_blank=True)

    def validate_document(self, value):
        if Tenant.objects.filter(document=value).exists():
            raise serializers.ValidationError("Uma empresa com este CNPJ/CPF já está cadastrada.")
        return value

    def validate_username(self, value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError("Este nome de usuário já está em uso.")
        return value

    @transaction.atomic
    def create(self, validated_data):
        tenant = Tenant.objects.create(
            name=validated_data['company_name'],
            trade_name=validated_data.get('trade_name', validated_data['company_name']),
            document=validated_data['document'],
            email=validated_data['company_email'],
            phone=validated_data.get('company_phone', '')
        )

        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['user_email'],
            password=validated_data['password'],
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', ''),
            tenant=tenant,
            role=RoleChoices.OWNER
        )

        return user
