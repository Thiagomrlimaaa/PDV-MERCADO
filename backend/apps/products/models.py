from decimal import Decimal
from django.db import models
from common.models import TenantBaseModel

class Category(TenantBaseModel):
    name = models.CharField(max_length=100, verbose_name="Nome da Categoria")
    description = models.TextField(blank=True, default="", verbose_name="Descrição")

    class Meta:
        verbose_name = "Categoria"
        verbose_name_plural = "Categorias"
        ordering = ['name']

    def __str__(self):
        return self.name

class Product(TenantBaseModel):
    UNIT_CHOICES = [
        ('UN', 'Unidade'),
        ('KG', 'Quilograma'),
        ('G', 'Grama'),
        ('CX', 'Caixa'),
        ('DZ', 'Dúzia'),
        ('PCT', 'Pacote'),
        ('L', 'Litro'),
    ]

    name = models.CharField(max_length=255, verbose_name="Nome do Produto")
    sku = models.CharField(max_length=50, blank=True, default="", verbose_name="SKU")
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, blank=True, related_name='products')
    unit = models.CharField(max_length=10, choices=UNIT_CHOICES, default='UN', verbose_name="Unidade")
    
    cost_price = models.DecimalField(max_digits=15, decimal_places=4, default=Decimal('0.0000'), verbose_name="Preço de Custo")
    selling_price = models.DecimalField(max_digits=15, decimal_places=4, default=Decimal('0.0000'), verbose_name="Preço de Venda")
    
    min_stock = models.DecimalField(max_digits=12, decimal_places=3, default=Decimal('0.000'), verbose_name="Estoque Mínimo")
    max_stock = models.DecimalField(max_digits=12, decimal_places=3, default=Decimal('0.000'), verbose_name="Estoque Máximo")
    
    is_weighable = models.BooleanField(default=False, verbose_name="Produto Pesável (Balança)")
    is_perishable = models.BooleanField(default=False, verbose_name="Produto Perecível")
    is_active = models.BooleanField(default=True, verbose_name="Ativo")

    class Meta:
        verbose_name = "Produto"
        verbose_name_plural = "Produtos"
        ordering = ['name']

    def __str__(self):
        return f"{self.name} - R$ {self.selling_price:.2f}"

    @property
    def margin_percent(self) -> float:
        if self.cost_price and self.cost_price > Decimal('0'):
            return float(((self.selling_price - self.cost_price) / self.cost_price) * Decimal('100'))
        return 0.0

class Barcode(TenantBaseModel):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='barcodes')
    code = models.CharField(max_length=50, verbose_name="Código de Barras")

    class Meta:
        verbose_name = "Código de Barras"
        verbose_name_plural = "Códigos de Barras"

    def __str__(self):
        return f"{self.code} -> {self.product.name}"
