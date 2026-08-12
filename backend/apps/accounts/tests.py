from django.test import TestCase
from rest_framework.test import APIClient
from rest_framework import status
from apps.tenants.models import Tenant
from apps.accounts.models import User, RoleChoices

class TenantRegisterTestCase(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_tenant_register_success(self):
        payload = {
            "company_name": "Mercadinho Hortifruti LTDA",
            "trade_name": "Super Hortifruti",
            "document": "98765432000188",
            "company_email": "contato@superhortifruti.com",
            "company_phone": "63999998888",
            "username": "admin_hortifruti",
            "user_email": "admin@superhortifruti.com",
            "password": "SenhaSegura123!",
            "first_name": "Carlos",
            "last_name": "Silva"
        }

        response = self.client.post('/api/v1/auth/register-tenant/', payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertIn("access", response.data)
        self.assertIn("refresh", response.data)

        # Verificar se o tenant e o usuário foram criados no banco
        tenant = Tenant.objects.get(document="98765432000188")
        self.assertEqual(tenant.name, "Mercadinho Hortifruti LTDA")

        user = User.objects.get(username="admin_hortifruti")
        self.assertEqual(user.tenant, tenant)
        self.assertEqual(user.role, RoleChoices.OWNER)
