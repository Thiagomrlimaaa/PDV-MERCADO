import uuid
from decimal import Decimal
from django.test import TestCase
from apps.tenants.models import Tenant
from apps.accounts.models import User, RoleChoices
from apps.products.models import Category, Product
from apps.cash.models import CashSession, CashStatus
from apps.sales.models import Sale, SaleStatus
from apps.sales.services import SaleCheckoutService

class SaleCheckoutTestCase(TestCase):
    def setUp(self):
        self.tenant = Tenant.objects.create(
            name="Mercadinho Teste LTDA",
            trade_name="Mercadinho Teste",
            document="12345678000199",
            email="contato@mercadinhoteste.com"
        )
        self.user = User.objects.create_user(
            username="caixa1",
            email="caixa1@mercadinhoteste.com",
            password="Password123!",
            tenant=self.tenant,
            role=RoleChoices.CASHIER
        )
        self.category = Category.objects.create(
            tenant=self.tenant,
            name="Hortifruti"
        )
        self.product = Product.objects.create(
            tenant=self.tenant,
            category=self.category,
            name="Banana Prata",
            unit="KG",
            cost_price=Decimal("3.5000"),
            selling_price=Decimal("6.9900"),
            is_weighable=True
        )
        self.cash_session = CashSession.objects.create(
            tenant=self.tenant,
            operator=self.user,
            status=CashStatus.OPEN,
            opening_balance=Decimal("100.0000")
        )

    def test_sale_checkout_service_success(self):
        items_data = [
            {'product_id': str(self.product.id), 'quantity': '2.500', 'unit_price': '6.99'}
        ]
        payments_data = [
            {'method': 'CASH', 'amount': '20.00'}
        ]

        sale = SaleCheckoutService.process_sale(
            tenant=self.tenant,
            operator=self.user,
            items_data=items_data,
            payments_data=payments_data,
            discount=Decimal('1.00'),
            cash_session=self.cash_session
        )

        self.assertEqual(sale.status, SaleStatus.COMPLETED)
        self.assertEqual(sale.tenant, self.tenant)
        self.assertEqual(sale.operator, self.user)
        self.assertEqual(sale.subtotal, Decimal('17.48')) # 2.5 * 6.99 = 17.475 -> 17.48
        self.assertEqual(sale.discount, Decimal('1.00'))
        self.assertEqual(sale.total_amount, Decimal('16.48'))
        self.assertEqual(sale.paid_amount, Decimal('20.00'))
        self.assertEqual(sale.change_amount, Decimal('3.52'))
        self.assertEqual(sale.items.count(), 1)
        self.assertEqual(sale.payments.count(), 1)

    def test_sale_checkout_idempotency(self):
        op_id = uuid.uuid4()
        items_data = [{'product_id': str(self.product.id), 'quantity': '1.000', 'unit_price': '6.99'}]
        payments_data = [{'method': 'PIX', 'amount': '6.99'}]

        sale1 = SaleCheckoutService.process_sale(
            tenant=self.tenant, operator=self.user, items_data=items_data, payments_data=payments_data, operation_id=op_id
        )

        # Re-enviar com o mesmo operation_id deve retornar a sale1 sem duplicar
        sale2 = SaleCheckoutService.process_sale(
            tenant=self.tenant, operator=self.user, items_data=items_data, payments_data=payments_data, operation_id=op_id
        )

        self.assertEqual(sale1.id, sale2.id)
        self.assertEqual(Sale.objects.filter(tenant=self.tenant).count(), 1)
