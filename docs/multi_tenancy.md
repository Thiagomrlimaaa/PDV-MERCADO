# ESPECIFICAÇÃO DE MULTI-TENANCY — SaaS PDV

## 1. Conceito e Objetivo
O SaaS PDV é uma plataforma multi-tenant onde múltiplos estabelecimentos comerciais (mercadinhos, minimercados, hortifrútis) compartilham a mesma infraestrutura, mantendo **isolamento lógico completo** dos seus dados.

```text
Tenant A (Mercadinho São José)
  ├── Usuários (Caixas, Gerentes)
  ├── Produtos & Estoque
  ├── Vendas & Caixas
  └── Financeiro

Tenant B (Hortifruti Central)
  ├── Usuários
  ├── Produtos & Estoque
  ├── Vendas & Caixas
  └── Financeiro
```

---

## 2. Invariantes de Isolamento
1. **Derivação Exclusiva por JWT**: O `tenant_id` NUNCA é aceito do corpo da requisição cliente. É derivado exclusivamente do token JWT autenticado pelo `TenantMiddleware`.
2. **Scoping Global no ORM**: Todos os modelos herdam de `TenantBaseModel` e usam o manager `for_tenant(tenant)` para impedir vazamentos acidentais.
3. **Validação de Propriedade (IDOR)**: Qualquer busca por `UUID` de recurso valida se `resource.tenant_id == request.tenant.id`. Se for diferente, retorna HTTP 404 Not Found.
