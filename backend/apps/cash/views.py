from decimal import Decimal
from django.utils import timezone
from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import CashSession, CashTransaction, CashStatus
from .serializers import CashSessionSerializer, CashTransactionSerializer

class CashSessionViewSet(viewsets.ModelViewSet):
    serializer_class = CashSessionSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        if hasattr(self.request, 'tenant') and self.request.tenant:
            return CashSession.objects.for_tenant(self.request.tenant)
        return CashSession.objects.none()

    def perform_create(self, serializer):
        serializer.save(
            tenant=self.request.tenant,
            operator=self.request.user,
            status=CashStatus.OPEN
        )

    @action(detail=True, methods=['post'])
    def close(self, request, pk=None):
        session = self.get_object()
        if session.status == CashStatus.CLOSED:
            return Response({"detail": "Sessão de caixa já está fechada."}, status=status.HTTP_400_BAD_REQUEST)

        reported_balance = Decimal(str(request.data.get('reported_balance', '0.00')))
        session.closing_balance_reported = reported_balance
        session.difference = reported_balance - session.closing_balance_expected
        session.status = CashStatus.CLOSED
        session.closed_at = timezone.now()
        session.save()

        return Response(self.get_serializer(session).data)

class CashTransactionViewSet(viewsets.ModelViewSet):
    serializer_class = CashTransactionSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        if hasattr(self.request, 'tenant') and self.request.tenant:
            return CashTransaction.objects.for_tenant(self.request.tenant)
        return CashTransaction.objects.none()

    def perform_create(self, serializer):
        serializer.save(
            tenant=self.request.tenant,
            operator=self.request.user
        )
