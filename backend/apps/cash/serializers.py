from rest_framework import serializers
from .models import CashSession, CashTransaction

class CashTransactionSerializer(serializers.ModelSerializer):
    operator_name = serializers.ReadOnlyField(source='operator.username')

    class Meta:
        model = CashTransaction
        fields = ['id', 'session', 'type', 'amount', 'reason', 'operator', 'operator_name', 'created_at']
        read_only_fields = ['id', 'operator', 'created_at']

class CashSessionSerializer(serializers.ModelSerializer):
    operator_name = serializers.ReadOnlyField(source='operator.username')
    transactions = CashTransactionSerializer(many=True, read_only=True)

    class Meta:
        model = CashSession
        fields = [
            'id', 'operator', 'operator_name', 'status', 'opening_balance',
            'closing_balance_expected', 'closing_balance_reported', 'difference',
            'opened_at', 'closed_at', 'transactions'
        ]
        read_only_fields = ['id', 'operator', 'opened_at', 'closed_at', 'difference']
