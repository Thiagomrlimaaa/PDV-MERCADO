# ARQUITETURA DO SISTEMA — SaaS PDV

## 1. Padrão Arquitetural: Modular Monolith
O sistema adota a arquitetura **Modular Monolith** desacoplada por domínios no backend Django 5.x.

```text
Frontend (Next.js App Router + TypeScript + Tailwind + PWA)
   │
   ▼ REST API (JSON / JWT Auth)
Backend (Django 5.x + Django REST Framework)
   │
   ├── common/             ← Base Models, Tenant Middleware, Exceptions, Decimal Utils
   ├── apps/
   │   ├── accounts/       ← Custom User, Auth & Tokens
   │   ├── tenants/        ← Organizations & Filiais
   │   ├── users/          ← User Profiles & RBAC Roles
   │   ├── products/       ← Catalog, Categories, Barcodes, Unit Conversions
   │   ├── inventory/      ← Stock Balances, Movements, Perdas, Inventories
   │   ├── suppliers/      ← Supplier Catalog
   │   ├── purchases/      ← Purchase Orders & Cost Averaging
   │   ├── sales/          ← Sales Transactions, Items, Payments
   │   ├── pos/            ← POS Sessions & Offline Sync Endpoint
   │   ├── cash/           ← Cash Registers, Sangria, Suprimento, Fechamento
   │   ├── customers/      ← Customer Management
   │   ├── finance/        ← Accounts Payable/Receivable, Cash Flow
   │   ├── reports/        ← Reporting Engine
   │   ├── analytics/      ← KPIs, ABC Curve, Giro, Ruptura Alerts
   │   └── audit/          ← Immutable Audit Logs
   │
   ▼
PostgreSQL 16 (Relational DB with Tenant Foreign Keys & Numeric Types)
Redis 7 + Celery (Caching, Task Queue & Background Processing)
```

## 2. Camadas de Responsabilidade

### Request → Response Lifecycle
1. **Request HTTP**: Chega com cabeçalho `Authorization: Bearer <JWT>`.
2. **TenantMiddleware**: Decodifica a sessão autorizada do token JWT e injeta `request.tenant` e `request.user`.
3. **DRF Permission Layer**: Valida o RBAC (ex: `has_perm('sales.create')`).
4. **Service Layer**: Contém a regra de negócio comercial e transacional (ex: `SaleCheckoutService.process_sale(...)`).
5. **ORM & Database**: Interage com o PostgreSQL através de `transaction.atomic()` e consultas otimizadas.
6. **Serializer Response**: Formata o contrato JSON com tipos monetários em string/decimal exato.
