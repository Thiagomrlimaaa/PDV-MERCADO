from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Category, Product, Barcode
from .serializers import CategorySerializer, ProductSerializer

class CategoryViewSet(viewsets.ModelViewSet):
    serializer_class = CategorySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        if hasattr(self.request, 'tenant') and self.request.tenant:
            return Category.objects.for_tenant(self.request.tenant)
        return Category.objects.none()

    def perform_create(self, serializer):
        serializer.save(tenant=self.request.tenant)

class ProductViewSet(viewsets.ModelViewSet):
    serializer_class = ProductSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        if hasattr(self.request, 'tenant') and self.request.tenant:
            qs = Product.objects.for_tenant(self.request.tenant)
            search = self.request.query_params.get('search')
            if search:
                qs = qs.filter(name__icontains=search) | qs.filter(sku__icontains=search)
            category_id = self.request.query_params.get('category')
            if category_id:
                qs = qs.filter(category_id=category_id)
            return qs
        return Product.objects.none()

    def perform_create(self, serializer):
        serializer.save(tenant=self.request.tenant)

    @action(detail=False, methods=['get'], url_path='barcode/(?P<barcode_val>[^/.]+)')
    def by_barcode(self, request, barcode_val=None):
        if not hasattr(request, 'tenant') or not request.tenant:
            return Response({"detail": "Tenant não identificado."}, status=status.HTTP_400_BAD_REQUEST)

        # Busca por código cadastrado na tabela Barcode ou SKU/id
        barcode_obj = Barcode.objects.filter(code=barcode_val, tenant=request.tenant).select_related('product').first()
        if barcode_obj:
            return Response(ProductSerializer(barcode_obj.product).data)

        # Fallback busca direta por SKU
        product = Product.objects.filter(sku=barcode_val, tenant=request.tenant).first()
        if product:
            return Response(ProductSerializer(product).data)

        return Response({"detail": "Produto não encontrado para o código de barras informado."}, status=status.HTTP_404_NOT_FOUND)
