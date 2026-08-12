# DIRETRIZES DE SEGURANÇA — SaaS PDV (OWASP Compliance)

## 1. Autenticação & Autorização
- **Autenticação JWT**: Tokens de acesso curtos (15 minutos) e tokens de refresh (7 dias) armazenados via `HttpOnly`, `Secure`, `SameSite=Lax` Cookies ou Authorization Header.
- **Controle de Acesso (RBAC)**: Autorização rigorosa no Backend por escopo de permissão (ex: `pos.open_cash`, `sales.cancel_item`, `inventory.adjust_stock`).

## 2. Proteção de Dados e Injeções
- **SQL Injection**: Uso exclusivo do Django ORM parametrizado. Proibida concatenação de raw SQL string.
- **XSS & CSRF**: Sanitização de entradas via Zod/Serializers, CSP Headers e CSRF tokens ativados.
- **Proteção contra IDOR**: Verificação cruzada obrigatória do `tenant_id` e propriedade do objeto em toda rota `/api/v1/<resource>/<uuid>/`.

## 3. Logs de Auditoria Imutáveis (`audit/`)
Todas as ações críticas geram registro automático no modelo `AuditLog`:
- **Usuário**: Identificação do operador/gestor.
- **Tenant**: Identificação do tenant.
- **Ação**: `PRICE_CHANGE`, `SALE_CANCEL`, `SANGRIA`, `PERMISSION_CHANGE`, etc.
- **Payload**: Estado anterior e estado novo em formato JSONB.
- **Metadata**: Endereço IP, Request ID e User-Agent.
