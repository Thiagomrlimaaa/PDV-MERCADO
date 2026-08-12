from decimal import Decimal
from django.db import models
from common.models import TenantBaseModel

class CashStatus(models.TextChoices):
    OPEN = 'OPEN', 'Aberto'
    CLOSED = 'CLOSED', 'Fechado'

class CashSession(TenantBaseModel):
    operator = models.ForeignKey('accounts.User', on_delete=models.PROTECT, related_name='cash_sessions')
    status = models.CharField(max_length=20, choices=CashStatus.choices, default=CashStatus.OPEN)
    
    opening_balance = models.DecimalField(max_digits=15, decimal_places=4, default=Decimal('0.0000'), verbose_name="Valor de Abertura")
    closing_balance_expected = models.DecimalField(max_digits=15, decimal_places=4, default=Decimal('0.0000'), verbose_name="Valor Esperado no Fechamento")
    closing_balance_reported = models.DecimalField(max_digits=15, decimal_places=4, default=Decimal('0.0000'), verbose_name="Valor Informado pelo Operador")
    difference = models.DecimalField(max_digits=15, decimal_places=4, default=Decimal('0.0000'), verbose_name="Diferença de Caixa")

    opened_at = models.DateTimeField(auto_now_add=True)
    closed_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        verbose_name = "Sessão de Caixa"
        verbose_name_plural = "Sessões de Caixa"
        ordering = ['-opened_at']

    def __str__(self):
        return f"Caixa {self.operator.username} ({self.get_status_display()})"

class CashTransactionType(models.TextChoices):
    SANGRIA = 'SANGRIA', 'Sangria (Retirada)'
    SUPRIMENTO = 'SUPRIMENTO', 'Suprimento (Entrada)'

class CashTransaction(TenantBaseModel):
    session = models.ForeignKey(CashSession, on_delete=models.CASCADE, related_name='transactions')
    type = models.CharField(max_length=20, choices=CashTransactionType.choices)
    amount = models.DecimalField(max_digits=15, decimal_places=4, verbose_name="Valor")
    reason = models.TextField(verbose_name="Motivo")
    operator = models.ForeignKey('accounts.User', on_delete=models.PROTECT)

    class Meta:
        verbose_name = "Movimentação de Caixa"
        verbose_name_plural = "Movimentações de Caixa"
        ordering = ['-created_at']
