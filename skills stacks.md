# SKILLS & TECH STACK — SaaS PDV (Gestão Inteligente para Pequenos Varejistas)

Este documento mapeia a **Stack Técnica Oficial** e as **42 Skills Essenciais** importadas e ativas em `.agents/skills/`, vinculadas diretamente aos módulos e às 23 fases de desenvolvimento do projeto.

---

## 1. Stack Técnica Oficial

### Backend
- **Linguagem & Framework**: Python 3.11+ / Django 5.x / Django REST Framework (DRF)
- **Banco de Dados**: PostgreSQL (Decimal/NUMERIC para valores monetários, locking pessimista/otimista para estoque, schema multi-tenant)
- **Fila & Processamento Assíncrono**: Redis + Celery
- **Autenticação & Autorização**: JWT (`djangorestframework-simplejwt`), RBAC granular por permissões, middleware de isolamento por Tenant (`organization_id`/`tenant_id`)

### Frontend & PDV
- **Framework & UI**: Next.js (App Router), React 18+, TypeScript (Modo estrito)
- **Estilização & Design System**: Tailwind CSS + `shadcn/ui` + Radix UI + Lucide Icons
- **Gestão de Estado**: TanStack Query (Server State), React Local State/Context (Local POS State)
- **Formulários & Validação**: React Hook Form + Zod (Validação espelhada no Backend)
- **Gráficos & Analytics**: Recharts + date-fns

### Operação Offline (PDV Offline-First)
- **Tecnologias**: Progressive Web App (PWA) + Service Worker + IndexedDB
- **Engine de Sincronização**: Fila local de operações, Idempotency Keys (`operation_id`), resolução de conflitos (`PENDING`, `SYNCING`, `SYNCED`, `FAILED`, `CONFLICT`)

### Infraestrutura, DevOps & Qualidade
- **Containers**: Docker + Docker Compose
- **CI/CD**: GitHub Actions (Lint, Type Check, Pytest, Playwright E2E, Security Audits)
- **Rede & Storage**: Cloudflare (CDN/DNS) + S3 / Cloudflare R2 (Object Storage)
- **Observabilidade**: Sentry + Logs Estruturados + Health Checks
- **Testes Backend**: Pytest + `pytest-django` + Factory Boy
- **Testes Frontend & E2E**: React Testing Library + Playwright

---

## 2. Matriz de Skills Essenciais (.agents/skills/)

Abaixo estão as 42 skills selecionadas e importadas do ecossistema enterprise do *Sistema TJ TO*, organizadas por domínio de aplicação no SaaS PDV:

### A. Arquitetura, Multi-Tenancy & Core Backend
1. **`architecture-patterns`**: Padrões de Clean Architecture, Modular Monolith, Service Layer e Repository Pattern.
2. **`backend-architect`**: Modelagem de domínios isolados no backend e separação clara de responsabilidades.
3. **`backend-development-feature-development`**: Fluxo estruturado de desenvolvimento de novas features backend.
4. **`django-pro`**: Padrões avançados de Django 5.x, ORM, views assíncronas, Celery e middlewares.
5. **`auth-implementation-patterns`**: Autenticação JWT, renovação de tokens e RBAC granular por tenant.
6. **`api-design-principles`**: Design de APIs RESTful idempotentes, versionamento, status HTTP semânticos e contrato JSON.
7. **`api-documenter`**: Padronização e documentação viva de endpoints.
8. **`openapi-spec-generation`**: Geração automática de especificações OpenAPI 3.0.
9. **`python-pro`**: Boas práticas de Python moderno, type hints, tratamento de exceções e data classes.
10. **`python-development-python-scaffold`**: Estruturação limpa de módulos Python.
11. **`clean-code-guard`**: Aplicação rigorosa de SOLID, DRY, KISS e código autoexplicativo.

### B. Banco de Dados, Precisão Financeira & Isolamento
12. **`database-architect`**: Modelagem relacional para SaaS multi-tenant, FKs, constraints e isolamento lógico.
13. **`postgresql`**: Tipos `NUMERIC`/`Decimal`, índices compostos, transações `ATOMIC`, `select_for_update` para estoque.
14. **`database-migration`**: Estratégias de migração de banco limpas e sem downtime.
15. **`database-migrations-sql-migrations`**: Controle fino de SQL DDL e migrations no Django.
16. **`sql-optimization-patterns`**: Otimização de queries SQL para alta performance sob carga de vendas.
17. **`sql-pro`**: Evitar problemas N+1 via `select_related` e `prefetch_related`.
18. **`data-quality-frameworks`**: Validação rigorosa de tipos monetários, arredondamento fiscal e integridade de dados.

### C. Frontend, UX/UI do PDV & Offline-First Engine
19. **`frontend-ui-engineering`**: Engenharia de componentes reutilizáveis, desacoplados e de alta performance.
20. **`frontend-developer`**: Construção da interface com foco na produtividade do operador e do gestor.
21. **`nextjs-app-router-patterns`**: Arquitetura do Next.js (App Router, Server Components vs Client Components).
22. **`tailwind-design-system`**: Design Tokens, sistema de cores semânticas e densidade de informação B2B.
23. **`react-state-management`**: Separação entre estado de servidor (TanStack Query) e estado volátil de caixa (React State).
24. **`javascript-mastery`**: Manipulação assíncrona, eventos e gerenciamento de recursos no browser.
25. **`typescript-pro`**: Tipagem estrita de payloads de venda, produtos e respostas da API.
26. **`typescript-advanced-types`**: Genéricos avançados e guardas de tipo para mensagens da fila offline.
27. **`ui-visual-validator`**: Validação visual de componentes do Design System.
28. **`accessibility-compliance-accessibility-audit`**: Conformidade com WCAG 2.2 AA (atalhos de teclado F2-F10 no PDV, contraste e foco).

### D. Segurança, Isolamento de Tenants & Auditoria
29. **`security-auditor`**: Auditoria contínua contra riscos do OWASP Top 10.
30. **`backend-security-coder`**: Proteção contra Injections, XSS, CSRF e vazamento de dados entre tenants.
31. **`idor-testing`**: Testes automatizados contra *Insecure Direct Object References* em endpoints multi-tenant.
32. **`api-security-best-practices`**: Rate limiting, CORS restrito, headers HTTP seguros e verificação de escopo.
33. **`frontend-security-coder`**: Sanitização de dados no cliente e armazenamento seguro de tokens em `HttpOnly Cookies`.
34. **`secrets-management`**: Gestão segura de variáveis de ambiente e chaves secretas.

### E. Regras de Negócio do PDV & Pagamentos
35. **`payment-integration`**: Padrões de transação de pagamentos (Dinheiro, PIX, Débito, Crédito, Troco e Múltiplos cartões).
36. **`kpi-dashboard-design`**: Cálculo de indicadores gerenciais (Ticket médio, Giro de estoque, Curva ABC e Margem Bruta).

### F. DevOps, Testes & Garantia de Qualidade
37. **`django-testing-quality`**: Suíte de testes unitários e de integração no Django usando Pytest e Factory Boy.
38. **`python-testing-patterns`**: Cobertura de testes em camadas de serviço e domínios de negócio.
39. **`javascript-testing-patterns`**: Testes de unidade e componentes no React.
40. **`cicd-automation-workflow-automate`**: Pipeline de CI/CD via GitHub Actions para execução de linters e suíte de testes.
41. **`deployment-engineer`**: Conteinerização Docker, orquestração Docker Compose e preparação para nuvem.
42. **`code-review-excellence`**: Critérios e padrões de qualidade para code review.

---

## 3. Mapeamento das Skills pelas Fases do Roadmap (`tasks do projeto.md`)

| Fase | Foco do Roadmap | Skills Aplicadas |
| :--- | :--- | :--- |
| **Fase 0 - 1** | Requisitos, Visão & Multi-tenancy | `business-analyst`, `backend-architect`, `architecture-patterns` |
| **Fase 2 - 4** | Arquitetura, DB Schema, Segurança & Auth | `django-pro`, `database-architect`, `postgresql`, `auth-implementation-patterns`, `security-auditor`, `idor-testing` |
| **Fase 5 - 7** | Produtos, Hortifruti, Estoque & Compras | `data-quality-frameworks`, `sql-pro`, `backend-development-feature-development`, `postgresql` |
| **Fase 8 - 9** | PDV, Caixa, Pagamentos & Engine Offline-First | `payment-integration`, `javascript-mastery`, `typescript-pro`, `react-state-management`, `accessibility-compliance-accessibility-audit` |
| **Fase 10 - 11**| Dashboard Gerencial & Inteligência Comercial | `kpi-dashboard-design`, `frontend-ui-engineering`, `tailwind-design-system` |
| **Fase 12 - 17**| Previsão, Financeiro, Fiscal, Auditoria & Logs | `data-quality-frameworks`, `backend-security-coder`, `openapi-spec-generation` |
| **Fase 18 - 20**| SaaS Multi-tenant, Backup & Observabilidade | `deployment-engineer`, `secrets-management`, `api-security-best-practices` |
| **Fase 21 - 23**| Testes E2E, Pentest, OWASP & Lançamento MVP | `django-testing-quality`, `javascript-testing-patterns`, `cicd-automation-workflow-automate`, `code-review-excellence` |
