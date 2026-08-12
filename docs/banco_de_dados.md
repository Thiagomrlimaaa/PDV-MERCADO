# MODELAGEM DE BANCO DE DADOS — SaaS PDV

## 1. Entidades Principais e Relacionamentos

```mermaid
erDiagram
    TENANT ||--o{ ESTABELECIMENTO : possui
    TENANT ||--o{ USER : possui
    TENANT ||--o{ PRODUCT : possui
    TENANT ||--o{ CATEGORY : possui
    TENANT ||--o{ SUPPLIER : possui
    TENANT ||--o{ SALE : possui
    TENANT ||--o{ CASH_SESSION : possui
    
    PRODUCT ||--o{ BARCODE : identifica
    PRODUCT }|--|| CATEGORY : pertence
    PRODUCT ||--o{ STOCK_BALANCE : mantem
    PRODUCT ||--o{ STOCK_MOVEMENT : gera
    
    CASH_SESSION ||--o{ SANGRIA : registra
    CASH_SESSION ||--o{ SUPRIMENTO : registra
    CASH_SESSION ||--o{ SALE : processa
    
    SALE ||--|{ SALE_ITEM : contem
    SALE ||--|{ PAYMENT : recebe
```

## 2. Tipos de Dados Críticos
- **Dinheiro / Valores Monetários**: `DecimalField(max_digits=15, decimal_places=4)` no Django / `NUMERIC(15, 4)` no PostgreSQL.
- **Quantidades**: `DecimalField(max_digits=12, decimal_places=3)` (permite gramas/frações de KG para hortifruti).
- **Chaves Primárias**: `UUIDField(primary_key=True, default=uuid.uuid4)`.
