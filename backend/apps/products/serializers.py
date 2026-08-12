from rest_framework import serializers
from .models import Category, Product, Barcode

class BarcodeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Barcode
        fields = ['id', 'code']

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'description', 'created_at']
        read_only_fields = ['id', 'created_at']

class ProductSerializer(serializers.ModelSerializer):
    barcodes = BarcodeSerializer(many=True, read_only=True)
    category_name = serializers.ReadOnlyField(source='category.name')
    margin_percent = serializers.ReadOnlyField()

    class Meta:
        model = Product
        fields = [
            'id', 'name', 'sku', 'category', 'category_name', 'unit',
            'cost_price', 'selling_price', 'margin_percent',
            'min_stock', 'max_stock', 'is_weighable', 'is_perishable', 'is_active',
            'barcodes', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']
