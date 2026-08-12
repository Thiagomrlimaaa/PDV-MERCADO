from rest_framework import viewsets, permissions, status
from rest_framework.response import Response
from .models import Sale
from .serializers import SaleSerializer, SaleCreateSerializer
from .services import SaleCheckoutService
from apps.cash.models import CashSession

class SaleViewSet(viewsets.ModelViewSet):
    serializer_class = SaleSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        if hasattr(self.request, 'tenant') and self.request.tenant:
            return Sale.objects.for_tenant(self.request.tenant)
        return Sale.objects.none()

    def create(self, request, *args, **kwargs):
        serializer = SaleCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data

        cash_session = None
        if data.get('cash_session_id'):
            cash_session = CashSession.objects.filter(id=data['cash_session_id'], tenant=request.tenant).first()

        sale = SaleCheckoutService.process_sale(
            tenant=request.tenant,
            operator=request.user,
            items_data=data['items'],
            payments_data=data['payments'],
            discount=data.get('discount', 0),
            cash_session=cash_session,
            operation_id=data.get('operation_id')
        )

        return Response(SaleSerializer(sale).data, status=status.HTTP_201_CREATED)
