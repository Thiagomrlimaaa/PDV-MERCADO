from decimal import Decimal, ROUND_HALF_UP

def round_money(value: Decimal) -> Decimal:
    """Arredonda valor financeiro para 2 casas decimais usando ROUND_HALF_UP"""
    if not isinstance(value, Decimal):
        value = Decimal(str(value))
    return value.quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)

def round_quantity(value: Decimal) -> Decimal:
    """Arredonda quantidade (ex: KG/G) para 3 casas decimais usando ROUND_HALF_UP"""
    if not isinstance(value, Decimal):
        value = Decimal(str(value))
    return value.quantize(Decimal('0.001'), rounding=ROUND_HALF_UP)
