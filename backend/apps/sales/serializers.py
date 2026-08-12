from rest_framework import serializers
from .models import Sale, SaleItem, Payment

class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = ['id', 'method', 'amount']

class SaleItemSerializer(serializers.ModelSerializer):
    product_name = serializers.ReadOnlyField(source='product.name')

    class Meta:
        model = SaleItem
        fields = ['id', 'product', 'product_name', 'quantity', 'unit_price', 'cost_price', 'total_price']

class SaleSerializer(serializers.ModelSerializer):
    items = SaleItemSerializer(many=True, read_only=True)
    payments = PaymentSerializer(many=True, read_only=True)
    operator_name = serializers.ReadOnlyField(source='operator.username')

    class Meta:
        model = Sale
        fields = [
            'id', 'operation_id', 'cash_session', 'operator', 'operator_name', 'status',
            'subtotal', 'discount', 'total_amount', 'paid_amount', 'change_amount',
            'completed_at', 'items', 'payments'
        ]
        read_only_fields = ['id', 'completed_at']

class SaleCreateSerializer(serializers.Serializer):
    operation_id = serializers.UUIDField(required=False)
    cash_session_id = serializers.UUIDField(required=False, allow_null=True)
    discount = serializers.DecimalField(max_digits=15, decimal_places=4, default=0.0)
    items = serializers.ListField(child=serializers.DictField())
    payments = serializers.ListField(child=serializers.DictField())
