from decimal import Decimal
from django.db import transaction
from common.utils.decimal import round_money, round_quantity
from apps.products.models import Product
from .models import Sale, SaleItem, Payment, SaleStatus

class SaleCheckoutService:
    @staticmethod
    @transaction.atomic
    def process_sale(tenant, operator, items_data, payments_data, discount=Decimal('0.00'), cash_session=None, operation_id=None):
        """
        Processa uma venda de forma transacional idempotente.
        """
        if operation_id:
            existing_sale = Sale.objects.filter(tenant=tenant, operation_id=operation_id).first()
            if existing_sale:
                return existing_sale

        subtotal = Decimal('0.0000')
        processed_items = []

        for item_data in items_data:
            product = Product.objects.select_for_update().get(id=item_data['product_id'], tenant=tenant)
            qty = round_quantity(Decimal(str(item_data['quantity'])))
            unit_price = round_money(Decimal(str(item_data.get('unit_price', product.selling_price))))
            cost_price = product.cost_price
            item_total = round_money(qty * unit_price)

            subtotal += item_total
            processed_items.append({
                'product': product,
                'quantity': qty,
                'unit_price': unit_price,
                'cost_price': cost_price,
                'total_price': item_total
            })

        discount_val = round_money(Decimal(str(discount)))
        total_amount = max(Decimal('0.00'), subtotal - discount_val)

        total_paid = Decimal('0.0000')
        processed_payments = []
        for p_data in payments_data:
            p_amount = round_money(Decimal(str(p_data['amount'])))
            total_paid += p_amount
            processed_payments.append({
                'method': p_data['method'],
                'amount': p_amount
            })

        change_amount = max(Decimal('0.00'), total_paid - total_amount)

        sale_kwargs = {
            'tenant': tenant,
            'operator': operator,
            'cash_session': cash_session,
            'status': SaleStatus.COMPLETED,
            'subtotal': subtotal,
            'discount': discount_val,
            'total_amount': total_amount,
            'paid_amount': total_paid,
            'change_amount': change_amount,
        }
        if operation_id:
            sale_kwargs['operation_id'] = operation_id

        sale = Sale.objects.create(**sale_kwargs)

        for item in processed_items:
            SaleItem.objects.create(
                tenant=tenant,
                sale=sale,
                product=item['product'],
                quantity=item['quantity'],
                unit_price=item['unit_price'],
                cost_price=item['cost_price'],
                total_price=item['total_price']
            )

        for p in processed_payments:
            Payment.objects.create(
                tenant=tenant,
                sale=sale,
                method=p['method'],
                amount=p['amount']
            )

        return sale
