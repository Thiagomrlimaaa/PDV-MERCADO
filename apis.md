
Crie na raiz:

SASS PDV/
├── agents.md
├── ideia.md
├── requisitos.md
├── skills stacks.md
├── tasks do projeto.md
├── multi tenancy.md
├── offline.md
├── arquitetura.md
├── banco.md~~roamvrrfrrfrroervem~~
└── api.md
api.md

# API SPECIFICATION

# SaaS PDV — Gestão Inteligente para Pequenos Varejistas

Versão: 1.0
Status: Base arquitetural do projeto

---

# 1. OBJETIVO

Este documento define o contrato oficial da API REST do SaaS PDV.

A API será responsável por:

- autenticação;
- autorização;
- tenants;
- estabelecimentos;
- usuários;
- produtos;
- categorias;
- clientes;
- fornecedores;
- estoque;
- vendas;
- itens de venda;
- caixa;
- pagamentos;
- compras;
- relatórios;
- dashboards;
- sincronização offline;
- auditoria;
- dispositivos PDV.

O frontend não deverá inventar endpoints.

Toda funcionalidade deverá seguir este documento.

---

# 2. STACK DA API

Backend:

- Python
- Django
- Django REST Framework
- PostgreSQL
- Redis
- Celery

Arquitetura:

```text
Client
   ↓
HTTPS
   ↓
Django
   ↓
DRF
   ↓
Application Layer
   ↓
Domain / Services
   ↓
Repositories / ORM
   ↓
PostgreSQL
3. PADRÃO DA API

A API será RESTful.

Base:

/api/v1/

Exemplos:

/api/v1/auth/login/
/api/v1/products/
/api/v1/sales/
/api/v1/customers/
4. HTTPS

Toda comunicação de produção deverá utilizar HTTPS.

HTTP não deverá ser utilizado para comunicação de dados sensíveis em produção.

5. CONTENT TYPE

Request padrão:

Content-Type: application/json

Response padrão:

Content-Type: application/json

Uploads utilizarão:

multipart/form-data

quando necessário.

6. AUTENTICAÇÃO

O sistema deverá utilizar autenticação baseada em token.

A estratégia exata poderá utilizar:

JWT

com:

Access Token
Refresh Token
7. ACCESS TOKEN

O Access Token deverá possuir vida curta.

Exemplo inicial:

15 minutos

O valor definitivo deverá ser configurável.

8. REFRESH TOKEN

O Refresh Token será utilizado para renovar a sessão.

Deverá possuir:

rotação;
revogação;
expiração;
proteção contra reutilização indevida.
9. LOGIN

Endpoint:

POST /api/v1/auth/login/

Request:

{
  "email": "usuario@empresa.com",
  "password": "senha"
}

Response:

{
  "access": "TOKEN",
  "refresh": "TOKEN",
  "user": {
    "id": "UUID",
    "name": "João",
    "email": "usuario@empresa.com"
  },
  "tenant": {
    "id": "UUID",
    "name": "Mercadinho São José"
  }
}
10. REFRESH

Endpoint:

POST /api/v1/auth/token/refresh/

Request:

{
  "refresh": "TOKEN"
}
11. LOGOUT

Endpoint:

POST /api/v1/auth/logout/

O refresh token deverá ser invalidado/revogado.

12. CURRENT USER

Endpoint:

GET /api/v1/auth/me/

Response:

{
  "id": "UUID",
  "name": "João",
  "email": "usuario@empresa.com",
  "role": "CASHIER",
  "tenant_id": "UUID",
  "establishments": []
}
13. HEADERS

Requests autenticados:

Authorization: Bearer ACCESS_TOKEN

Sincronização poderá utilizar:

X-Device-ID: UUID
X-Request-ID: UUID
X-Idempotency-Key: UUID
14. REQUEST ID

Toda requisição deverá possuir um identificador único.

Header:

X-Request-ID

Se não enviado pelo cliente, o backend deverá gerar.

Esse identificador deverá aparecer nos logs.

15. IDEMPOTENCY KEY

Operações críticas deverão aceitar:

X-Idempotency-Key

Principalmente:

vendas;
pagamentos;
operações de caixa;
sincronização;
criação de documentos financeiros.

Isso é obrigatório para o modo offline.

16. MULTI-TENANCY

O tenant será determinado pelo contexto autenticado.

Não confiar em:

{
  "tenant_id": "..."
}

enviado pelo frontend.

O backend deverá definir o tenant a partir da autenticação/membership.

17. ESTABLISHMENT

Quando necessário, o estabelecimento poderá ser informado através de:

X-Establishment-ID: UUID

ou definido pelo contexto do usuário/dispositivo.

O backend deverá validar:

User
    ↓
Tenant
    ↓
Establishment
18. FORMATO DE RESPOSTA

Resposta de sucesso:

{
  "data": {},
  "meta": {}
}

Para listas:

{
  "data": [],
  "meta": {
    "page": 1,
    "page_size": 20,
    "total": 100,
    "total_pages": 5
  }
}
19. FORMATO DE ERRO

Todos os erros deverão seguir padrão.

Exemplo:

{
  "error": {
    "code": "PRODUCT_NOT_FOUND",
    "message": "Produto não encontrado.",
    "details": {},
    "request_id": "UUID"
  }
}
20. CÓDIGOS HTTP

Utilizar:

200 OK
201 Created
204 No Content
400 Bad Request
401 Unauthorized
403 Forbidden
404 Not Found
409 Conflict
422 Unprocessable Entity
429 Too Many Requests
500 Internal Server Error
503 Service Unavailable
21. PAGINAÇÃO

Listagens deverão utilizar paginação.

Exemplo:

GET /api/v1/products/?page=1&page_size=20

Limite máximo:

100

O backend deverá impedir páginas excessivamente grandes.

22. FILTROS

Exemplo:

GET /api/v1/products/?search=arroz&active=true

Filtros deverão ser específicos por recurso.

23. ORDENAÇÃO

Exemplo:

GET /api/v1/products/?ordering=name

Não permitir campos arbitrários sem whitelist.

24. PRODUTOS
Listar produtos
GET /api/v1/products/
Criar produto
POST /api/v1/products/

Request:

{
  "name": "Arroz 5kg",
  "barcode": "7890000000000",
  "sku": "ARR-5KG",
  "category_id": "UUID",
  "unit": "UN",
  "cost_price": "18.50",
  "sale_price": "24.90",
  "minimum_stock": "10"
}
Detalhar
GET /api/v1/products/{id}/
Atualizar
PATCH /api/v1/products/{id}/
Desativar
POST /api/v1/products/{id}/deactivate/

Produtos não deverão ser excluídos fisicamente quando já possuírem histórico de vendas.

25. CÓDIGO DE BARRAS

Endpoint:

GET /api/v1/products/barcode/{barcode}/

Objetivo:

Permitir consulta extremamente rápida pelo PDV.

Resposta:

{
  "data": {
    "id": "UUID",
    "name": "Arroz 5kg",
    "barcode": "7890000000000",
    "sale_price": "24.90",
    "unit": "UN",
    "stock": "25"
  }
}
26. CATEGORIAS
GET /api/v1/categories/
POST /api/v1/categories/
GET /api/v1/categories/{id}/
PATCH /api/v1/categories/{id}/
DELETE /api/v1/categories/{id}/

Categorias utilizadas por vendas não deverão ser excluídas fisicamente.

27. CLIENTES
GET /api/v1/customers/
POST /api/v1/customers/
GET /api/v1/customers/{id}/
PATCH /api/v1/customers/{id}/

Campos possíveis:

name
document
phone
email
address
notes
28. FORNECEDORES
GET /api/v1/suppliers/
POST /api/v1/suppliers/
GET /api/v1/suppliers/{id}/
PATCH /api/v1/suppliers/{id}/
29. ESTOQUE
Consultar estoque
GET /api/v1/inventory/
Detalhar estoque
GET /api/v1/inventory/{product_id}/
Movimentações
GET /api/v1/inventory/movements/
30. MOVIMENTAÇÃO DE ESTOQUE

Tipos:

SALE
PURCHASE
ADJUSTMENT
LOSS
DAMAGE
RETURN
TRANSFER
INITIAL

Toda movimentação deverá possuir:

id
tenant_id
establishment_id
product_id
type
quantity
unit_cost
reference_type
reference_id
created_by
created_at
31. REGRA DE ESTOQUE

Não alterar estoque diretamente sem gerar movimentação quando a operação exigir rastreabilidade.

Exemplo:

Venda
 ↓
SaleItem
 ↓
StockMovement
 ↓
Inventory atualizado
32. VENDAS
Criar venda
POST /api/v1/sales/

Request:

{
  "establishment_id": "UUID",
  "customer_id": null,
  "items": [
    {
      "product_id": "UUID",
      "quantity": "2",
      "unit_price": "24.90"
    }
  ],
  "payments": [
    {
      "method": "CASH",
      "amount": "49.80"
    }
  ],
  "idempotency_key": "UUID"
}
33. VENDA — RESPONSE
{
  "data": {
    "id": "UUID",
    "number": 1524,
    "status": "COMPLETED",
    "subtotal": "49.80",
    "discount": "0.00",
    "total": "49.80",
    "items": [],
    "payments": [],
    "created_at": "2026-08-12T12:00:00Z"
  }
}
34. STATUS DA VENDA
PENDING
COMPLETED
CANCELLED
REFUNDED
35. CANCELAMENTO

Endpoint:

POST /api/v1/sales/{id}/cancel/

O cancelamento deverá:

validar permissão;
registrar auditoria;
gerar movimentação reversa quando aplicável;
preservar histórico;
nunca apagar silenciosamente a venda.
36. VENDA OFFLINE

O endpoint deverá aceitar:

X-Device-ID
X-Idempotency-Key

Exemplo:

POST /api/v1/sales/sync/

Request:

{
  "operation_id": "UUID",
  "device_id": "UUID",
  "occurred_at": "2026-08-12T12:00:00Z",
  "payload": {
    "items": [],
    "payments": []
  }
}
37. SINCRONIZAÇÃO

Endpoint:

POST /api/v1/sync/push/

Envia operações locais para o servidor.

38. SYNC PUSH

Request:

{
  "device_id": "UUID",
  "operations": [
    {
      "operation_id": "UUID",
      "type": "SALE_CREATED",
      "occurred_at": "2026-08-12T12:00:00Z",
      "payload": {}
    }
  ]
}

Response:

{
  "data": {
    "processed": [
      {
        "operation_id": "UUID",
        "status": "SYNCED",
        "server_id": "UUID"
      }
    ],
    "failed": [],
    "conflicts": []
  }
}
39. SYNC PULL

Endpoint:

GET /api/v1/sync/pull/

Parâmetros:

cursor

Exemplo:

GET /api/v1/sync/pull/?cursor=123456
40. CURSOR

A sincronização deverá utilizar cursor incremental.

Exemplo:

cursor = 100

Servidor retorna alterações posteriores a:

100

Response:

{
  "data": {
    "changes": [],
    "next_cursor": "150",
    "has_more": true
  }
}
41. SYNC STATUS

Endpoint:

GET /api/v1/sync/status/

Response:

{
  "data": {
    "device_id": "UUID",
    "last_sync_at": "2026-08-12T12:00:00Z",
    "pending_operations": 3,
    "failed_operations": 0
  }
}
42. DISPOSITIVOS
Registrar dispositivo
POST /api/v1/devices/
Listar
GET /api/v1/devices/
Detalhar
GET /api/v1/devices/{id}/
Revogar
POST /api/v1/devices/{id}/revoke/
43. CAIXA
Abrir caixa
POST /api/v1/cash-registers/open/

Request:

{
  "establishment_id": "UUID",
  "opening_amount": "200.00"
}
44. CAIXA ATUAL
GET /api/v1/cash-registers/current/
45. MOVIMENTAÇÃO DE CAIXA
POST /api/v1/cash-registers/{id}/movements/

Tipos:

SALE
SUPPLY
WITHDRAWAL
REFUND
ADJUSTMENT
46. SANGRIA

Endpoint:

POST /api/v1/cash-registers/{id}/withdrawals/
47. SUPRIMENTO

Endpoint:

POST /api/v1/cash-registers/{id}/supplies/
48. FECHAMENTO

Endpoint:

POST /api/v1/cash-registers/{id}/close/

Request:

{
  "counted_amount": "1500.00"
}

Response:

{
  "data": {
    "expected_amount": "1480.00",
    "counted_amount": "1500.00",
    "difference": "20.00",
    "status": "CLOSED"
  }
}
49. PAGAMENTOS

Métodos:

CASH
PIX
DEBIT
CREDIT
VOUCHER
OTHER
50. PAGAMENTO

Estrutura:

{
  "method": "CASH",
  "amount": "50.00",
  "received_amount": "100.00",
  "change_amount": "50.00"
}
51. REGRA DE PAGAMENTO

O backend deverá validar:

sum(payments) >= sale.total

quando aplicável.

Não confiar no valor calculado pelo frontend.

52. COMPRAS
GET /api/v1/purchases/
POST /api/v1/purchases/
GET /api/v1/purchases/{id}/
PATCH /api/v1/purchases/{id}/
POST /api/v1/purchases/{id}/receive/
53. RECEBIMENTO DE COMPRA

Ao receber uma compra:

Purchase
 ↓
PurchaseItems
 ↓
StockMovement
 ↓
Inventory

O processo deverá ocorrer dentro de transação quando aplicável.

54. DASHBOARD

Endpoint:

GET /api/v1/dashboard/

Response poderá incluir:

{
  "data": {
    "sales_today": "4500.00",
    "sales_count": 120,
    "average_ticket": "37.50",
    "top_products": [],
    "low_stock_products": [],
    "sales_by_hour": [],
    "sales_comparison": {}
  }
}
55. PRODUTOS MAIS VENDIDOS

Endpoint:

GET /api/v1/analytics/top-products/

Parâmetros:

period
start_date
end_date
limit

Exemplo:

GET /api/v1/analytics/top-products/?period=30d&limit=10
56. PRODUTOS PARADOS

Endpoint:

GET /api/v1/analytics/slow-products/

Objetivo:

Identificar produtos com baixa movimentação.

57. ALERTA DE ESTOQUE

Endpoint:

GET /api/v1/analytics/stock-alerts/

Categorias:

OUT_OF_STOCK
LOW_STOCK
OVERSTOCK
58. COMPARAÇÃO DE VENDAS

Endpoint:

GET /api/v1/analytics/sales-comparison/

Exemplos:

today vs yesterday
this week vs previous week
this month vs previous month
59. ANÁLISE DE HORÁRIOS

Endpoint:

GET /api/v1/analytics/sales-by-hour/

Objetivo:

Identificar horários de maior movimento.

60. AUDITORIA

Endpoint:

GET /api/v1/audit-logs/

Somente usuários autorizados.

Filtros:

user
action
entity
date
61. USUÁRIOS
GET /api/v1/users/
POST /api/v1/users/
GET /api/v1/users/{id}/
PATCH /api/v1/users/{id}/
POST /api/v1/users/{id}/deactivate/
62. ROLES

Roles iniciais:

OWNER
ADMIN
MANAGER
CASHIER
STOCK
VIEWER
63. PERMISSIONS

As permissões deverão ser granulares.

Exemplos:

products.read
products.create
products.update
products.delete

sales.read
sales.create
sales.cancel

inventory.read
inventory.adjust

customers.read
customers.create
customers.update

purchases.read
purchases.create
purchases.receive

cash.read
cash.open
cash.close
cash.withdraw
cash.supply

reports.read

users.read
users.create
users.update
users.deactivate

settings.read
settings.update
64. REGRA DE AUTORIZAÇÃO

A API deverá validar:

Authentication
        ↓
Tenant
        ↓
Establishment
        ↓
Role
        ↓
Permission
        ↓
Resource
65. RATE LIMITING

Endpoints sensíveis deverão possuir rate limiting.

Principalmente:

login
refresh
password reset
sync
66. VALIDAÇÃO

Nunca confiar no frontend.

O backend deverá validar:

tipos;
formatos;
valores;
limites;
relacionamentos;
permissões;
tenant;
estabelecimento;
estoque;
pagamentos.
67. DINHEIRO

Valores monetários não deverão utilizar:

float

Preferir:

Decimal

No PostgreSQL:

NUMERIC
68. QUANTIDADES

Produtos vendidos por unidade:

1
2
3

Produtos vendidos por peso:

0.250
1.500
2.750

A quantidade deverá suportar precisão definida pelo domínio.

69. TRANSAÇÕES

Operações críticas deverão utilizar transações atômicas.

Exemplo:

Criar venda
 ↓
Criar itens
 ↓
Registrar pagamento
 ↓
Atualizar estoque
 ↓
Criar movimentação
 ↓
Auditoria

Se uma etapa crítica falhar:

ROLLBACK

quando a operação exigir atomicidade.

70. CONCORRÊNCIA

Operações de estoque e caixa deverão considerar concorrência.

Evitar:

read
 ↓
calculate
 ↓
write

sem proteção em operações críticas.

Utilizar mecanismos apropriados do PostgreSQL/Django.

71. SOFT DELETE

Entidades históricas não deverão ser apagadas fisicamente.

Preferir:

is_active
deleted_at

conforme o domínio.

Principalmente:

produtos;
clientes;
fornecedores;
usuários;
categorias.
72. AUDITORIA

Operações críticas deverão gerar audit log.

Exemplos:

SALE_CREATED
SALE_CANCELLED
PRODUCT_CREATED
PRODUCT_UPDATED
STOCK_ADJUSTED
CASH_OPENED
CASH_CLOSED
USER_CREATED
USER_PERMISSION_CHANGED
DEVICE_REVOKED
73. VERSIONAMENTO

A API deverá possuir versionamento explícito:

/api/v1/

Uma versão nova será criada somente quando houver breaking changes.

74. DOCUMENTAÇÃO

A API deverá possuir documentação OpenAPI.

Preferencialmente:

drf-spectacular

Endpoints:

/api/schema/
/api/docs/

ou equivalente.

75. HEALTH CHECK

Endpoint:

GET /health/

Deverá verificar disponibilidade básica da aplicação.

76. READINESS

Endpoint:

GET /ready/

Poderá validar:

Application
Database
Redis
77. OBSERVABILIDADE

Requests deverão ser rastreáveis através de:

request_id
tenant_id
user_id
device_id

quando disponíveis.

78. LOGGING

Nunca registrar em logs:

password
access_token
refresh_token
card_number
CVV

Dados sensíveis deverão ser mascarados.

79. SEGURANÇA

A API deverá seguir princípios OWASP.

Obrigatório:

autenticação;
autorização;
tenant isolation;
validação;
rate limiting;
CSRF quando aplicável;
CORS restritivo;
security headers;
proteção contra IDOR;
proteção contra mass assignment;
logs de segurança;
auditoria.
80. MASS ASSIGNMENT

Não permitir que o cliente envie campos administrativos livremente.

Exemplo proibido:

{
  "role": "OWNER",
  "tenant_id": "OUTRO_TENANT"
}

O serializer deverá controlar explicitamente os campos permitidos.

81. CACHE

Dados de leitura frequente poderão utilizar Redis.

Exemplo:

product barcode lookup
dashboard
analytics

Cache deverá possuir isolamento por tenant.

82. INVALIDAÇÃO DE CACHE

Quando produto/preço/estoque mudar:

mutation
 ↓
database
 ↓
cache invalidation

Não confiar somente em TTL para dados críticos.

83. ASYNC

Operações pesadas poderão utilizar Celery.

Exemplos:

relatórios
analytics
exportações
processamentos grandes
notificações

O checkout do PDV deverá continuar rápido.

84. REGRA DE PERFORMANCE

O endpoint de venda deverá ser tratado como endpoint crítico.

Objetivo:

p95 < 500ms

em condições normais de produção, desconsiderando latência externa de serviços de pagamento/fiscais.

85. OFFLINE

A API deverá considerar que:

cliente pode ficar sem conexão

Portanto:

requests poderão ser repetidos;
operações poderão chegar atrasadas;
operações poderão chegar duplicadas;
timestamps poderão ser antigos;
dispositivo poderá sincronizar após horas.

O backend deverá tratar essas condições.

86. IDEMPOTÊNCIA OFFLINE

Toda operação crítica offline deverá possuir:

operation_id

O servidor deverá manter registro suficiente para impedir processamento duplicado.

87. CONFLITOS

Quando houver conflito:

{
  "operation_id": "UUID",
  "status": "CONFLICT",
  "code": "STOCK_CONFLICT",
  "message": "A operação requer resolução."
}

Não ocultar conflitos silenciosamente.

88. RETRIES

O cliente poderá repetir operações.

O servidor deverá responder de forma idempotente quando a operação já tiver sido processada.

89. API E BANCO

A API nunca deverá permitir acesso direto ao banco pelo frontend.

Fluxo obrigatório:

Frontend
 ↓
API
 ↓
Application Service
 ↓
Domain
 ↓
ORM
 ↓
Database
90. API E REGRAS DE NEGÓCIO

Regras importantes não deverão existir somente no frontend.

Exemplo:

Frontend:
"Não permite vender estoque negativo"

Backend:
Também valida.

O backend é a autoridade.

91. FRONTEND

O frontend deverá consumir a API através de um client centralizado.

Não espalhar:

fetch()

aleatoriamente pelos componentes.

Preferir:

services/
api/
hooks/

com abstração organizada.

92. TYPESCRIPT

Tipos das respostas da API deverão ser compartilhados ou gerados a partir do schema OpenAPI quando possível.

Objetivo:

Backend Schema
       ↓
OpenAPI
       ↓
Generated Types
       ↓
Frontend
93. API CLIENT

Criar camada:

src/lib/api/

ou equivalente.

Estrutura sugerida:

api/
├── client.ts
├── auth.ts
├── products.ts
├── sales.ts
├── inventory.ts
├── customers.ts
├── purchases.ts
├── cash.ts
├── analytics.ts
├── sync.ts
└── devices.ts
94. SERVICES BACKEND

Backend deverá separar responsabilidades.

Exemplo:

apps/
├── accounts/
├── tenants/
├── establishments/
├── products/
├── inventory/
├── sales/
├── cash/
├── purchases/
├── customers/
├── analytics/
├── devices/
├── synchronization/
└── audit/
95. NÃO COLOCAR REGRA COMPLEXA NO VIEWSET

Evitar:

class SaleViewSet:
    def create(...):
        # 300 linhas

Preferir:

View
 ↓
Serializer
 ↓
Application Service
 ↓
Domain logic
 ↓
Repository/ORM
96. CHECKOUT

O checkout deverá ser tratado como fluxo crítico.

Conceitualmente:

Cart
 ↓
Validate
 ↓
Calculate
 ↓
Create Sale
 ↓
Create Items
 ↓
Process Payments
 ↓
Update Inventory
 ↓
Register Cash
 ↓
Audit
 ↓
Response
97. CÁLCULO DE TOTAL

O backend deverá recalcular:

subtotal
discount
taxes
total

quando aplicável.

Nunca confiar somente no valor enviado pelo frontend.

98. PREÇO

O preço efetivamente utilizado na venda deverá ser armazenado no item da venda.

Exemplo:

Product current price:
R$ 10,00

Sale:
R$ 9,50

O histórico da venda deverá permanecer:

R$ 9,50

mesmo que o produto depois passe a custar:

R$ 12,00
99. HISTÓRICO

Nunca depender do estado atual do produto para reconstruir vendas antigas.

A venda deverá armazenar seu próprio snapshot necessário.

100. REGRA FINAL DA API

A API deverá ser:

Segura
Multi-tenant
Idempotente
Observável
Versionada
Documentada
Offline-aware
Transacional
Escalável

O backend é a fonte de autoridade para:

Permissões
Tenant
Preços
Estoque
Totais
Vendas
Pagamentos
Caixa
Regras de negócio

O frontend é responsável pela experiência do usuário.

O servidor é responsável pela integridade do negócio.

101. REGRA PARA O AGENTE DE DESENVOLVIMENTO

O agente NÃO deverá criar endpoints novos sem antes:

verificar este documento;
verificar requisitos.md;
verificar banco.md;
verificar multi tenancy.md;
verificar offline.md;
verificar arquitetura.md;
atualizar a documentação caso uma alteração arquitetural seja realmente necessária.

Não criar endpoints duplicados.

Não criar modelos duplicados.

Não criar regras de negócio conflitantes.

Não alterar contratos existentes sem avaliar impacto no frontend, offline e sincronização.

102. DEFINITION OF DONE — API

Uma funcionalidade de API somente será considerada concluída quando possuir:

endpoint;
serializer/schema;
validação;
autorização;
tenant isolation;
testes;
tratamento de erros;
documentação OpenAPI;
logs quando necessário;
auditoria quando necessário;
suporte a idempotência quando aplicável;
integração com o frontend;
análise de impacto offline quando aplicável.
103. PRINCÍPIO ARQUITETURAL FINAL

O sistema deverá seguir:

                    FRONTEND
                       │
                       ▼
                  REST API
                       │
                       ▼
             APPLICATION SERVICES
                       │
                       ▼
                  DOMAIN LOGIC
                       │
                       ▼
                    ORM
                       │
                       ▼
                 POSTGRESQL

Com infraestrutura auxiliar:

Redis
Celery
Object Storage
Monitoring
Logging

E para o PDV:

Frontend
   ↓
IndexedDB
   ↓
Offline Queue
   ↓
Sync API
   ↓
Backend

Nenhuma camada deverá assumir responsabilidades que pertencem a outra.

104. REGRA DE OURO

Antes de implementar qualquer endpoint, responder:

1. Qual requisito ele atende?
2. Qual ator pode utilizá-lo?
3. Qual tenant ele pertence?
4. Qual estabelecimento ele pertence?
5. Qual permissão é necessária?
6. É uma operação crítica?
7. Precisa de idempotência?
8. Funciona offline?
9. Precisa de auditoria?
10. Precisa de transação?
11. Pode gerar conflito?
12. Como será testado?

Se essas perguntas não puderem ser respondidas, o endpoint não deverá ser implementado.


### Agora a documentação base fica assim

```text
SASS PDV
│
├── agents.md
│
├── ideia.md
│
├── requisitos.md
│
├── skills stacks.md
│
├── tasks do projeto.md
│
├── arquitetura.md
│
├── banco.md
│
├── multi tenancy.md
│
├── offline.md
│
└── api.md
```
