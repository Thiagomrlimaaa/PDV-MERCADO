import pytest
from decimal import Decimal
from apps.tenants.models import Tenant
from apps.accounts.models import User, RoleChoices
from apps.products.models import Category, Product
from apps.cash.models import CashSession, CashStatus

@pytest.fixture
def tenant(db):
    return Tenant.objects.create(
        name="Mercadinho Teste LTDA",
        trade_name="Mercadinho Teste",
        document="12345678000199",
        email="contato@mercadinhoteste.com"
    )

@pytest.fixture
def user(db, tenant):
    return User.objects.create_user(
        username="caixa1",
        email="caixa1@mercadinhoteste.com",
        password="Password123!",
        tenant=tenant,
        role=RoleChoices.CASHIER
    )

@pytest.fixture
def category(db, tenant):
    return Category.objects.create(
        tenant=tenant,
        name="Hortifruti"
    )

@pytest.fixture
def product(db, tenant, category):
    return Product.objects.create(
        tenant=tenant,
        category=category,
        name="Banana Prata",
        unit="KG",
        cost_price=Decimal("3.5000"),
        selling_price=Decimal("6.9900"),
        is_weighable=True
    )

@pytest.fixture
def cash_session(db, tenant, user):
    return CashSession.objects.create(
        tenant=tenant,
        operator=user,
        status=CashStatus.OPEN,
        opening_balance=Decimal("100.0000")
    )
