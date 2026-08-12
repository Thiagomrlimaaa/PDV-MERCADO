# ESPECIFICAÇÃO DE API REST — SaaS PDV

**Versão:** 1.0  
**Status:** Base arquitetural da API REST  
**Prefix:** `/api/v1/`  

---

# 1. Visão Geral

A API REST do SaaS PDV é construída sobre Django 5.x + Django REST Framework, com autenticação JWT e isolamento multi-tenant derivado do contexto autenticado.

```text
Client (Next.js / PWA)
   │
   ▼ HTTPS / JWT Bearer
[ Django API Router ]
   │
   ├── /api/v1/auth/             ← Autenticação JWT (Login, Refresh, Me)
   ├── /api/v1/tenants/          ← Gestão da Empresa / Filiais
   ├── /api/v1/products/         ← Produtos, Categorias, Balança & Códigos de Barras
   ├── /api/v1/pos/              ← Operações do PDV & Sync Offline Idempotente
   ├── /api/v1/cash/             ← Sessões de Caixa, Sangria, Suprimento e Fechamento
   ├── /api/v1/sales/            ← Vendas Transacionais, Itens & Pagamentos
   ├── /api/v1/inventory/        ← Saldos de Estoque, Movimentações & Perdas
   ├── /api/v1/suppliers/        ← Fornecedores & Compras
   ├── /api/v1/finance/          ← Contas a pagar/receber & Fluxo de caixa
   ├── /api/v1/analytics/        ← KPIs, Curva ABC & Alertas de Ruptura
   └── /api/v1/audit/            ← Audit Logs Imutáveis
```

---

# 2. Contrato de Autenticação JWT

### Login
`POST /api/v1/auth/login/`

**Request:**
```json
{
  "email": "operador@mercadinho.com",
  "password": "SenhaSegura123!"
}
```

**Response (200 OK):**
```json
{
  "access": "eyJhbGciOiJIUzI1NiIsIn...",
  "refresh": "eyJhbGciOiJIUzI1NiIsIn...",
  "user": {
    "id": "u456a789-e89b-12d3-a456-426614174000",
    "username": "caixa1",
    "role": "CASHIER"
  },
  "tenant": {
    "id": "t123a456-e89b-12d3-a456-426614174000",
    "name": "Mercadinho São José LTDA"
  }
}
```

### Refresh Token
`POST /api/v1/auth/refresh/`

### Dados do Usuário Autenticado
`GET /api/v1/auth/me/`

---

# 3. Contrato de Vendas & PDV Transacional

### Processar Venda (Online)
`POST /api/v1/sales/`

**Request:**
```json
{
  "operation_id": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
  "cash_session_id": "c123a456-e89b-12d3-a456-426614174000",
  "discount": "1.50",
  "items": [
    {
      "product_id": "p789a456-e89b-12d3-a456-426614174000",
      "quantity": "2.500",
      "unit_price": "6.99"
    }
  ],
  "payments": [
    {
      "method": "CASH",
      "amount": "20.00"
    }
  ]
}
```

**Response (201 Created):**
```json
{
  "id": "s999a456-e89b-12d3-a456-426614174000",
  "operation_id": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
  "status": "COMPLETED",
  "subtotal": "17.4800",
  "discount": "1.5000",
  "total_amount": "15.9800",
  "paid_amount": "20.0000",
  "change_amount": "4.0200",
  "completed_at": "2026-08-12T15:20:00Z"
}
```

### Sincronização Lote Offline (Idempotente)
`POST /api/v1/pos/sync/`

**Request:**
```json
{
  "sales": [
    {
      "operation_id": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
      "discount": "0.00",
      "items": [...],
      "payments": [...]
    }
  ]
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "synced_count": 1,
  "sales": [...]
}
```

---

# 4. Contrato de Caixa (Fechamento Cego & Sangria)

### Abertura de Caixa
`POST /api/v1/cash/sessions/`
`{"opening_balance": "100.00"}`

### Sangria
`POST /api/v1/cash/transactions/`
`{"session": "UUID", "type": "SANGRIA", "amount": "200.00", "reason": "Recolhimento nota alta"}`

### Suprimento
`POST /api/v1/cash/transactions/`
`{"session": "UUID", "type": "SUPRIMENTO", "amount": "50.00", "reason": "Troco inicial extra"}`

### Fechamento Cego de Caixa
`POST /api/v1/cash/sessions/{id}/close/`
`{"reported_balance": "1480.00"}`

---

# 5. Códigos de Erro da API

| Código HTTP | Erro | Descrição |
| :--- | :--- | :--- |
| **400** | `INVALID_PAYLOAD` | Validação de dados (ex: quantidade negativa, troco inconsistente) |
| **401** | `UNAUTHORIZED` | Token JWT ausente ou expirado |
| **403** | `FORBIDDEN` | Perfil sem permissão para ação (ex: caixa tentando alterar preço) |
| **404** | `NOT_FOUND` | Recurso não encontrado ou pertencente a outro tenant |
| **409** | `CONFLICT` | `operation_id` em duplicidade com conflito |
| **500** | `INTERNAL_ERROR` | Erro interno tratado no servidor |
