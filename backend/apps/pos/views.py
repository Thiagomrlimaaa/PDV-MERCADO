from rest_framework import views, permissions, status
from rest_framework.response import Response
from apps.sales.services import SaleCheckoutService
from apps.sales.serializers import SaleSerializer

class POSSyncView(views.APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        sales_batch = request.data.get('sales', [])
        synced_sales = []

        for sale_data in sales_batch:
            op_id = sale_data.get('operation_id')
            sale = SaleCheckoutService.process_sale(
                tenant=request.tenant,
                operator=request.user,
                items_data=sale_data.get('items', []),
                payments_data=sale_data.get('payments', []),
                discount=sale_data.get('discount', 0),
                operation_id=op_id
            )
            synced_sales.append(SaleSerializer(sale).data)

        return Response({
            "status": "success",
            "synced_count": len(synced_sales),
            "sales": synced_sales
        }, status=status.HTTP_200_OK)
