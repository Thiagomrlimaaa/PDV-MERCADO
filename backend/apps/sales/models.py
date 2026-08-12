import uuid
from decimal import Decimal
from django.db import models
from common.models import TenantBaseModel

class SaleStatus(models.TextChoices):
    PENDING = 'PENDING', 'Pendente'
    COMPLETED = 'COMPLETED', 'Concluída'
    CANCELED = 'CANCELED', 'Cancelada'

class Sale(TenantBaseModel):
    operation_id = models.UUIDField(default=uuid.uuid4, unique=True, verbose_name="ID de Operação Offline/Sync")
    cash_session = models.ForeignKey('cash.CashSession', on_delete=models.PROTECT, related_name='sales', null=True, blank=True)
    operator = models.ForeignKey('accounts.User', on_delete=models.PROTECT, related_name='sales')
    status = models.CharField(max_length=20, choices=SaleStatus.choices, default=SaleStatus.COMPLETED)
    
    subtotal = models.DecimalField(max_digits=15, decimal_places=4, default=Decimal('0.0000'))
    discount = models.DecimalField(max_digits=15, decimal_places=4, default=Decimal('0.0000'))
    total_amount = models.DecimalField(max_digits=15, decimal_places=4, default=Decimal('0.0000'))
    paid_amount = models.DecimalField(max_digits=15, decimal_places=4, default=Decimal('0.0000'))
    change_amount = models.DecimalField(max_digits=15, decimal_places=4, default=Decimal('0.0000'))

    completed_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Venda"
        verbose_name_plural = "Vendas"
        ordering = ['-completed_at']

    def __str__(self):
        return f"Venda R$ {self.total_amount:.2f} ({self.completed_at.strftime('%d/%m/%Y %H:%M')})"

class SaleItem(TenantBaseModel):
    sale = models.ForeignKey(Sale, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey('products.Product', on_delete=models.PROTECT)
    quantity = models.DecimalField(max_digits=12, decimal_places=3, verbose_name="Quantidade")
    unit_price = models.DecimalField(max_digits=15, decimal_places=4, verbose_name="Preço Unitário")
    cost_price = models.DecimalField(max_digits=15, decimal_places=4, verbose_name="Preço de Custo")
    total_price = models.DecimalField(max_digits=15, decimal_places=4, verbose_name="Preço Total")

    class Meta:
        verbose_name = "Item da Venda"
        verbose_name_plural = "Itens da Venda"

class PaymentMethod(models.TextChoices):
    CASH = 'CASH', 'Dinheiro'
    PIX = 'PIX', 'PIX'
    DEBIT = 'DEBIT', 'Cartão de Débito'
    CREDIT = 'CREDIT', 'Cartão de Crédito'

class Payment(TenantBaseModel):
    sale = models.ForeignKey(Sale, on_delete=models.CASCADE, related_name='payments')
    method = models.CharField(max_length=20, choices=PaymentMethod.choices)
    amount = models.DecimalField(max_digits=15, decimal_places=4, verbose_name="Valor Pago")

    class Meta:
        verbose_name = "Pagamento"
        verbose_name_plural = "Pagamentos"
