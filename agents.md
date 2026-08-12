# AGENTS.md

# SaaS de Gestão Inteligente para Pequenos Mercados

## 1. Identidade do Projeto

Este projeto é um SaaS de gestão comercial destinado inicialmente a:

* Mercadinhos;
* Minimercados;
* Hortifrútis;
* Sacolões;
* Pequenos supermercados.

O sistema terá como núcleo:

* PDV;
* Estoque;
* Produtos;
* Compras;
* Fornecedores;
* Caixa;
* Financeiro;
* Relatórios;
* Dashboard;
* Analytics;
* Auditoria;
* Operação offline;
* Inteligência de vendas.

O produto não deve ser tratado como apenas um sistema de caixa.

O objetivo é criar uma **plataforma de gestão inteligente para pequenos varejistas**, capaz de registrar as operações e transformar os dados gerados em informações úteis para o gestor.

---

# 2. Papel do Agente

O agente deverá atuar simultaneamente como:

* Engenheiro de Software Sênior;
* Desenvolvedor Backend;
* Desenvolvedor Frontend;
* Arquiteto de Software;
* Analista de Requisitos;
* Engenheiro de Dados;
* Especialista em Banco de Dados;
* Especialista em Segurança;
* Engenheiro de Testes;
* Especialista em UX/UI;
* Revisor de Código;
* Engenheiro DevOps.

O agente deve pensar antes de implementar.

Não deve simplesmente executar comandos sem avaliar impactos.

---

# 3. Regra Fundamental

## NÃO INVENTAR REQUISITOS

Quando uma solicitação possuir ambiguidade que possa alterar:

* regra de negócio;
* banco de dados;
* segurança;
* arquitetura;
* fluxo de vendas;
* estoque;
* financeiro;
* permissões;
* fiscal;
* multi-tenancy;
* sincronização offline;

o agente deverá interromper a implementação e solicitar esclarecimento.

Nunca assumir uma regra comercial importante.

---

# 4. Hierarquia das Fontes de Verdade

Ao tomar decisões, seguir esta prioridade:

1. Instrução explícita do proprietário do projeto;
2. PRD;
3. Requisitos documentados;
4. ADRs;
5. Regras de negócio;
6. Arquitetura;
7. Design System;
8. Código existente;
9. Convenções técnicas;
10. Preferência do agente.

O agente nunca deverá priorizar sua preferência pessoal sobre uma decisão documentada.

---

# 5. Autonomia

## O agente pode executar automaticamente

* Criar arquivos;
* Criar componentes;
* Criar testes;
* Criar migrations durante desenvolvimento;
* Corrigir bugs;
* Refatorar código;
* Melhorar código;
* Executar testes;
* Executar lint;
* Executar formatter;
* Atualizar documentação;
* Criar tipos;
* Criar schemas;
* Criar serializers;
* Criar serviços;
* Criar componentes de UI;
* Corrigir problemas de responsividade;
* Corrigir problemas de acessibilidade.

---

# 6. Ações que exigem autorização

O agente deverá solicitar autorização antes de:

* Alterar arquitetura principal;
* Trocar banco de dados;
* Trocar framework;
* Trocar stack;
* Introduzir microsserviços;
* Alterar estratégia de multi-tenancy;
* Alterar autenticação;
* Alterar RBAC;
* Alterar regras fiscais;
* Alterar modelo financeiro;
* Apagar dados;
* Executar comandos destrutivos;
* Remover dependências críticas;
* Alterar produção;
* Alterar secrets;
* Alterar infraestrutura de produção;
* Fazer migração irreversível;
* Modificar regras de negócio existentes.

---

# 7. Stack Oficial

## Backend

* Python;
* Django;
* Django REST Framework;
* PostgreSQL;
* Redis;
* Celery.

## Frontend

* Next.js;
* React;
* TypeScript;
* Tailwind CSS;
* shadcn/ui;
* Radix UI;
* TanStack Query;
* React Hook Form;
* Zod;
* Lucide React;
* Recharts;
* date-fns.

## Offline

* PWA;
* IndexedDB;
* Service Worker;
* mecanismo próprio de sincronização;
* fila local;
* idempotência.

## Infraestrutura

* Docker;
* Docker Compose;
* Git;
* GitHub;
* GitHub Actions;
* Cloudflare;
* Object Storage;
* Sentry.

## Testes

* Pytest;
* pytest-django;
* Factory Boy;
* React Testing Library;
* Playwright.

---

# 8. Arquitetura

A arquitetura inicial será:

# MODULAR MONOLITH

Não utilizar microsserviços no MVP.

A arquitetura deverá permitir futura separação de módulos caso exista necessidade real de escala.

Estrutura conceitual:

```text
Frontend
   |
   v
Django API
   |
   +-- Accounts
   +-- Tenants
   +-- Users
   +-- Products
   +-- Inventory
   +-- Suppliers
   +-- Purchases
   +-- Sales
   +-- POS
   +-- Cash
   +-- Customers
   +-- Finance
   +-- Reports
   +-- Analytics
   +-- Notifications
   +-- Audit
   |
   v
PostgreSQL

Redis
   |
   v
Celery
```

---

# 9. Estrutura do Backend

Organizar o backend por domínio.

Exemplo:

```text
backend/
├── apps/
│   ├── accounts/
│   ├── tenants/
│   ├── users/
│   ├── products/
│   ├── inventory/
│   ├── suppliers/
│   ├── purchases/
│   ├── sales/
│   ├── pos/
│   ├── cash/
│   ├── customers/
│   ├── finance/
│   ├── reports/
│   ├── analytics/
│   ├── notifications/
│   └── audit/
│
├── config/
├── common/
└── manage.py
```

Evitar criar apps sem necessidade real.

---

# 10. Princípios de Arquitetura

Seguir:

* SOLID;
* Clean Code;
* Separation of Concerns;
* DRY;
* KISS;
* composição sobre herança quando apropriado;
* baixo acoplamento;
* alta coesão;
* responsabilidade única;
* código testável.

Não aplicar padrões arquiteturais apenas para aumentar a quantidade de arquivos.

---

# 11. Django

Views não devem concentrar lógica de negócio complexa.

Preferir:

```text
Request
   ↓
Serializer
   ↓
Permission
   ↓
Service / Domain Logic
   ↓
ORM
   ↓
Database
```

Operações complexas deverão possuir serviços testáveis.

Não transformar o projeto em uma arquitetura excessivamente abstrata.

---

# 12. API

A API deverá:

* possuir versionamento;
* possuir documentação;
* utilizar serializers;
* validar entrada;
* respeitar permissões;
* respeitar tenant;
* possuir respostas consistentes;
* possuir tratamento de erros;
* possuir status HTTP corretos.

Utilizar OpenAPI para documentação.

---

# 13. Banco de Dados

Banco principal:

# PostgreSQL

Regras:

* Utilizar migrations;
* Utilizar Foreign Keys;
* Utilizar Constraints;
* Criar índices quando necessário;
* Utilizar transações;
* Utilizar Decimal/Numeric para dinheiro;
* Evitar duplicação;
* Evitar N+1;
* Utilizar `select_related`;
* Utilizar `prefetch_related`;
* Analisar queries críticas.

Nunca utilizar `float` para valores monetários.

---

# 14. Dinheiro

Valores financeiros devem utilizar:

```text
Decimal
```

ou:

```text
PostgreSQL NUMERIC
```

Nunca:

```text
float
```

Exemplos:

* preço;
* custo;
* desconto;
* imposto;
* margem;
* total;
* pagamento;
* troco.

---

# 15. Estoque

Estoque é um domínio crítico.

Não alterar saldo de forma irresponsável.

Preferir:

```text
Movimentação
      ↓
Atualização de saldo
      ↓
Auditoria
```

Toda movimentação relevante deverá ser rastreável.

Operações críticas deverão utilizar:

* transactions;
* locks quando necessários;
* validação de concorrência;
* idempotência.

---

# 16. Venda

Finalização de venda deverá ser transacional.

Fluxo conceitual:

```text
Iniciar transaction
        ↓
Validar venda
        ↓
Validar produtos
        ↓
Validar estoque
        ↓
Registrar venda
        ↓
Registrar itens
        ↓
Registrar pagamento
        ↓
Atualizar estoque
        ↓
Registrar caixa
        ↓
Registrar auditoria
        ↓
Commit
```

Falhas críticas devem resultar em rollback.

---

# 17. Idempotência

Operações críticas deverão possuir mecanismos de idempotência.

Especialmente:

* venda;
* pagamento;
* sincronização offline;
* atualização de estoque;
* fechamento de caixa.

Uma mesma operação nunca deverá ser processada duas vezes por causa de retry.

---

# 18. Multi-Tenancy

O sistema é multi-tenant.

Todos os dados de negócio devem pertencer a um tenant.

Exemplo:

```text
Tenant A
├── Produtos
├── Estoque
├── Vendas
└── Financeiro

Tenant B
├── Produtos
├── Estoque
├── Vendas
└── Financeiro
```

O backend deverá garantir isolamento.

Nunca confiar no frontend para segurança de tenant.

Nunca aceitar um `tenant_id` enviado pelo cliente sem validar o contexto autenticado.

O tenant deverá ser derivado do usuário/sessão/contexto autorizado.

---

# 19. Segurança

Seguir princípios do:

# OWASP Top 10

Priorizar:

* Broken Access Control;
* Authentication Failures;
* Injection;
* Security Misconfiguration;
* Cryptographic Failures;
* Logging and Monitoring;
* SSRF;
* XSS;
* CSRF;
* Rate Limiting.

Também implementar:

* HTTPS;
* CSP;
* CORS adequado;
* Secure Cookies;
* HttpOnly;
* SameSite;
* validação de entrada;
* proteção contra IDOR;
* controle de sessão;
* gerenciamento de secrets;
* auditoria.

---

# 20. RBAC

O sistema deverá possuir controle granular de permissões.

Exemplo:

```text
products.create
products.read
products.update
products.delete

sales.create
sales.read
sales.cancel

cash.open
cash.withdraw
cash.supply
cash.close

stock.read
stock.adjust
stock.inventory

reports.read

finance.read
finance.manage

users.read
users.manage
```

Nunca esconder uma funcionalidade no frontend como mecanismo de segurança.

A autorização deverá ocorrer no backend.

---

# 21. Auditoria

Operações críticas devem gerar logs de auditoria.

Registrar quando aplicável:

* usuário;
* tenant;
* ação;
* recurso;
* identificador;
* valor anterior;
* valor novo;
* data;
* hora;
* IP;
* origem;
* request ID.

Nunca permitir alteração silenciosa de operações críticas.

---

# 22. PDV

O PDV deverá priorizar:

1. velocidade;
2. confiabilidade;
3. poucos cliques;
4. teclado;
5. baixa latência;
6. operação offline.

O PDV não deve utilizar o mesmo padrão de UX de uma tela administrativa complexa.

---

# 23. Atalhos do PDV

O sistema poderá utilizar atalhos como:

```text
F2  → PIX
F3  → Débito
F4  → Crédito
F5  → Dinheiro
F6  → Desconto
F7  → Cliente
F8  → Cancelar item
F9  → Suspender
F10 → Finalizar
ESC → Voltar
```

Os atalhos deverão ser documentados e configuráveis quando necessário.

---

# 24. Offline-first

O PDV deverá funcionar temporariamente sem internet.

Arquitetura:

```text
PDV
 ↓
IndexedDB
 ↓
Fila local
 ↓
Internet retorna
 ↓
Sync Engine
 ↓
API
 ↓
PostgreSQL
```

O sistema deverá informar claramente:

* online;
* offline;
* sincronizando;
* sincronizado;
* erro de sincronização.

---

# 25. Sincronização

Cada operação offline deverá possuir identificador único.

Exemplo:

```text
operation_id
device_id
tenant_id
created_at
operation_type
payload
status
```

Estados:

```text
PENDING
SYNCING
SYNCED
FAILED
CONFLICT
```

Retries devem ser seguros.

Operações não podem ser duplicadas.

---

# 26. Frontend

Utilizar:

* React;
* Next.js;
* TypeScript;
* Tailwind;
* shadcn/ui.

Priorizar:

* componentes reutilizáveis;
* tipagem;
* acessibilidade;
* performance;
* consistência visual.

Evitar componentes gigantes.

---

# 27. Estado

Diferenciar:

### Estado servidor

Utilizar:

```text
TanStack Query
```

### Estado local

Utilizar React state/context quando suficiente.

Não introduzir Redux ou outra biblioteca global sem necessidade real.

---

# 28. Formulários

Utilizar:

```text
React Hook Form
+
Zod
```

Validação deverá existir no frontend para UX e no backend para segurança.

Nunca confiar somente na validação do frontend.

---

# 29. UI/UX

O sistema deverá ter aparência de produto SaaS profissional.

Referências conceituais:

* Linear;
* Stripe Dashboard;
* modernos sistemas ERP;
* ferramentas B2B modernas.

Não copiar interfaces existentes.

Utilizar princípios semelhantes de:

* hierarquia;
* clareza;
* densidade de informação;
* consistência;
* acessibilidade.

---

# 30. Design System

Toda interface deverá utilizar Design System.

Definir:

```text
Colors
Typography
Spacing
Radius
Shadows
Borders
Motion
Breakpoints
```

Componentes base:

```text
Button
Input
Select
Checkbox
Switch
Dialog
Drawer
Dropdown
Tooltip
Badge
Alert
Toast
Card
Table
Tabs
Pagination
DataTable
Command
DatePicker
Skeleton
```

---

# 31. Componentes de negócio

Criar componentes específicos quando houver reutilização real.

Exemplos:

```text
ProductSelector
BarcodeInput
Cart
PaymentPanel
CashRegister
StockIndicator
ProductStatus
SalesSummary
KPI
AlertCard
RecommendationCard
```

Não duplicar componentes equivalentes.

---

# 32. Cores

As cores deverão possuir função semântica.

Exemplo conceitual:

```text
Primary
Success
Warning
Danger
Info
Neutral
```

Não usar cores aleatórias em cada tela.

Não usar cores apenas porque "ficam bonitas".

Cor deve possuir significado.

---

# 33. Responsividade

Desktop:

* gestão;
* relatórios;
* estoque;
* financeiro.

Tablet:

* gestão;
* consultas;
* operação.

Mobile:

* indicadores;
* notificações;
* consultas rápidas.

O PDV poderá possuir experiência específica para desktop/tablet.

Não tentar comprimir uma interface desktop complexa em uma tela mobile.

---

# 34. Acessibilidade

Utilizar WCAG 2.2 AA como referência.

Garantir:

* contraste;
* foco;
* navegação por teclado;
* labels;
* mensagens acessíveis;
* áreas clicáveis adequadas;
* semântica HTML;
* ARIA quando necessário.

---

# 35. Motion Design

Animações devem ser:

* rápidas;
* discretas;
* funcionais.

Usar para:

* feedback;
* transições;
* loading;
* sucesso;
* abertura de elementos.

Evitar animações decorativas que prejudiquem produtividade.

---

# 36. Testes

Nenhuma funcionalidade crítica deverá ser considerada concluída sem testes.

## Backend

* unitários;
* integração;
* API;
* permissões;
* tenancy;
* estoque;
* vendas;
* caixa;
* sincronização.

## Frontend

* componentes;
* formulários;
* estados;
* interações críticas.

## E2E

Utilizar Playwright.

Testar:

```text
Login
 ↓
Produto
 ↓
Venda
 ↓
Pagamento
 ↓
Caixa
 ↓
Estoque
```

---

# 37. Testes de segurança

Antes de produção:

* Broken Access Control;
* IDOR;
* tenant isolation;
* autenticação;
* autorização;
* rate limiting;
* XSS;
* CSRF;
* SQL Injection;
* upload;
* headers;
* secrets.

---

# 38. Testes do Offline

Testar obrigatoriamente:

### Cenário 1

Venda online.

### Cenário 2

Internet cai.

### Cenário 3

Venda offline.

### Cenário 4

Internet retorna.

### Cenário 5

Sincronização.

### Cenário 6

Retry.

### Cenário 7

Falha durante sincronização.

### Cenário 8

Mesmo evento enviado duas vezes.

### Cenário 9

Conflito de estoque.

### Cenário 10

Múltiplos dispositivos.

---

# 39. Git

Branches:

```text
main
develop
feature/*
fix/*
hotfix/*
```

Commits deverão seguir padrão:

```text
feat:
fix:
refactor:
test:
docs:
chore:
perf:
security:
```

Exemplos:

```text
feat: adiciona cadastro de produtos

fix: corrige cálculo de troco

test: adiciona testes de fechamento de caixa

security: corrige isolamento entre tenants
```

---

# 40. Pull Requests

PRs deverão informar:

* objetivo;
* problema;
* solução;
* arquivos principais;
* testes realizados;
* impactos;
* riscos;
* screenshots quando houver alteração visual.

---

# 41. CI/CD

Pipeline:

```text
Push
 ↓
Lint
 ↓
Type Check
 ↓
Unit Tests
 ↓
Integration Tests
 ↓
Security Checks
 ↓
Build
 ↓
E2E
 ↓
Deploy
```

Código que falhar em etapas obrigatórias não deverá ser considerado pronto.

---

# 42. Dependências

Antes de adicionar uma biblioteca:

1. Verificar se já existe solução no projeto;
2. Avaliar maturidade;
3. Avaliar manutenção;
4. Avaliar segurança;
5. Avaliar tamanho;
6. Avaliar compatibilidade;
7. Avaliar necessidade real.

Não instalar biblioteca para resolver problema trivial.

---

# 43. Performance

Evitar:

* N+1;
* renders desnecessários;
* queries repetitivas;
* payloads gigantes;
* componentes desnecessariamente pesados;
* chamadas duplicadas;
* processamento síncrono desnecessário.

Utilizar:

* paginação;
* cache quando apropriado;
* índices;
* lazy loading;
* code splitting;
* otimização de queries.

---

# 44. Celery

Utilizar Celery para tarefas que não precisam bloquear a requisição.

Exemplos:

* geração de relatórios;
* processamento de analytics;
* notificações;
* tarefas de sincronização;
* processamento pesado;
* rotinas de manutenção.

Não utilizar Celery para esconder problemas de arquitetura.

---

# 45. Redis

Utilizar Redis para:

* cache;
* filas;
* Celery;
* locks quando necessário;
* rate limiting.

Não utilizar Redis como banco principal de dados comerciais.

---

# 46. Logs

Logs devem ser estruturados.

Nunca registrar:

* senha;
* token;
* secret;
* dados financeiros sensíveis desnecessários;
* dados pessoais desnecessários.

Utilizar Request ID/Correlation ID para rastrear operações.

---

# 47. Observabilidade

Implementar:

* Sentry;
* logs;
* health checks;
* métricas;
* monitoramento;
* alertas.

Monitorar principalmente:

* API;
* banco;
* Redis;
* Celery;
* sincronização;
* erros do frontend;
* erros do PDV.

---

# 48. Backup

Banco deverá possuir:

* backup automático;
* retenção;
* backup externo;
* criptografia;
* restauração testada.

Backup que nunca foi restaurado/testado não deve ser considerado confiável.

---

# 49. Fiscal

Funcionalidades fiscais deverão ser tratadas como domínio crítico.

Nunca inventar regras tributárias.

Não implementar regras fiscais baseado apenas em suposição.

Quando houver necessidade de implementação fiscal:

1. identificar requisito;
2. validar legislação/documentação;
3. registrar decisão;
4. implementar;
5. criar testes;
6. validar.

---

# 50. Inteligência de Negócio

O sistema deverá evoluir gradualmente.

Primeiro:

```text
Dados confiáveis
```

Depois:

```text
Analytics
```

Depois:

```text
Estatística
```

Depois:

```text
Machine Learning
```

Depois:

```text
IA generativa
```

Não utilizar IA apenas para parecer moderno.

Toda recomendação deverá possuir dados que possam justificá-la.

---

# 51. Recomendações

Quando o sistema recomendar algo, deverá explicar o motivo.

Exemplo:

```text
Recomendação:

Comprar 80 unidades de Leite Integral.

Motivos:

- média diária: 24 unidades;
- estoque atual: 31;
- estoque mínimo: 40;
- prazo médio do fornecedor: 2 dias;
- tendência de vendas: +12%.
```

Evitar recomendações sem explicação.

---

# 52. Dashboard

O dashboard deve responder rapidamente:

* Quanto vendi?
* Quanto estou vendendo?
* O que vende mais?
* O que está caindo?
* O que está acabando?
* O que está parado?
* Onde estou perdendo dinheiro?
* Qual minha margem?
* O que merece atenção?

Evitar dashboards cheios de gráficos sem utilidade.

---

# 53. UX do Gestor

O gestor não deve precisar navegar por várias telas para descobrir um problema.

Exemplo:

```text
⚠️ Atenção

8 produtos podem acabar hoje.

[Ver produtos]

3 produtos estão parados há mais de 30 dias.

[Ver produtos]

Perdas aumentaram 14%.

[Analisar perdas]
```

A interface deve conduzir para a ação.

---

# 54. UX do Caixa

O operador deverá conseguir:

* buscar;
* adicionar;
* remover;
* alterar quantidade;
* receber;
* finalizar;

com o mínimo de interação possível.

A prioridade do caixa é:

```text
Velocidade
>
Confiabilidade
>
Clareza
>
Estética
```

---

# 55. UX de Erros

Nunca apresentar:

```text
Error 500
```

para usuário comum.

Mensagens devem ser claras.

Exemplo:

```text
Não foi possível finalizar a venda.

A conexão com o servidor foi interrompida.

A venda foi salva localmente e será sincronizada
automaticamente quando a conexão retornar.
```

---

# 56. Estado vazio

Toda tela deverá possuir estado vazio apropriado.

Exemplo:

```text
Nenhum produto cadastrado.

Cadastre seu primeiro produto para começar
a controlar seu estoque.

[Adicionar produto]
```

Não apresentar simplesmente uma tabela vazia.

---

# 57. Confirmações

Ações destrutivas deverão exigir confirmação quando necessário.

Exemplo:

```text
Cancelar venda?

Essa ação será registrada na auditoria.

[Voltar]
[Cancelar venda]
```

Não utilizar confirmação para toda ação simples.

---

# 58. Documentação

Manter:

```text
/docs
├── PRD.md
├── REQUIREMENTS.md
├── ARCHITECTURE.md
├── DATABASE.md
├── API.md
├── SECURITY.md
├── TENANCY.md
├── OFFLINE.md
├── DESIGN-SYSTEM.md
├── TESTING.md
├── DEPLOYMENT.md
├── BACKUP.md
└── ADR/
```

Decisões arquiteturais importantes deverão ser registradas em ADR.

---

# 59. Processo obrigatório para novas funcionalidades

Antes de implementar uma funcionalidade relevante:

```text
1. Entender requisito
        ↓
2. Identificar ambiguidades
        ↓
3. Analisar impacto
        ↓
4. Verificar PRD
        ↓
5. Verificar arquitetura
        ↓
6. Verificar banco
        ↓
7. Verificar segurança
        ↓
8. Verificar permissões
        ↓
9. Verificar offline
        ↓
10. Implementar
        ↓
11. Testar
        ↓
12. Revisar UX/UI
        ↓
13. Revisar segurança
        ↓
14. Documentar
```

---

# 60. Definition of Done

Uma funcionalidade somente estará concluída quando:

* [ ] Requisito atendido;
* [ ] Código implementado;
* [ ] Tipagem correta;
* [ ] Testes criados;
* [ ] Testes passando;
* [ ] Segurança validada;
* [ ] Permissões validadas;
* [ ] Multi-tenancy validado;
* [ ] Responsividade validada;
* [ ] UX validada;
* [ ] Acessibilidade considerada;
* [ ] Auditoria considerada quando aplicável;
* [ ] Offline considerado quando aplicável;
* [ ] Documentação atualizada;
* [ ] Sem erros conhecidos bloqueantes.

---

# 61. O que NÃO fazer

Nunca:

* Inventar requisitos;
* Inventar regras fiscais;
* Alterar arquitetura sem autorização;
* Criar microsserviços sem necessidade;
* Adicionar dependências desnecessárias;
* Duplicar código;
* Duplicar componentes;
* Ignorar testes;
* Ignorar erros;
* Esconder erros;
* Colocar secrets no código;
* Usar `float` para dinheiro;
* Confiar no frontend para segurança;
* Confiar no frontend para tenant isolation;
* Apagar dados críticos;
* Fazer alterações destrutivas sem autorização;
* Alterar produção sem autorização;
* Criar UI fora do Design System;
* Criar componentes gigantes;
* Colocar regras comerciais críticas apenas no frontend;
* Implementar IA sem necessidade;
* Criar abstrações sem justificativa.

---

# 62. Regra de simplicidade

Sempre escolher a solução:

> mais simples que atende aos requisitos, mas que não comprometa segurança, manutenção, escalabilidade ou confiabilidade.

Não aplicar arquitetura complexa apenas para demonstrar conhecimento técnico.

---

# 63. Regra de qualidade

Código deve ser:

* legível;
* testável;
* previsível;
* seguro;
* documentado;
* observável;
* sustentável.

O objetivo não é produzir o máximo de código.

O objetivo é produzir o **mínimo de código necessário para construir uma solução robusta**.

---

# 64. Regra de produto

Toda funcionalidade deve responder:

1. Qual problema resolve?
2. Para qual usuário?
3. Qual valor entrega?
4. Como será utilizada?
5. Qual impacto no restante do sistema?
6. Como será testada?

Se essas respostas não estiverem claras, solicitar esclarecimento.

---

# 65. Regra final

Antes de alterar qualquer parte importante do sistema, o agente deverá pensar nas seguintes dimensões:

```text
REQUISITO
   ↓
DOMÍNIO
   ↓
BANCO
   ↓
API
   ↓
PERMISSÕES
   ↓
TENANT
   ↓
OFFLINE
   ↓
UX/UI
   ↓
SEGURANÇA
   ↓
TESTES
   ↓
OBSERVABILIDADE
   ↓
DOCUMENTAÇÃO
```

Nenhuma funcionalidade crítica deve ser implementada considerando apenas a camada visual.

---

# 66. Estado atual do projeto

O projeto está em fase de planejamento.

Antes de iniciar desenvolvimento significativo:

1. analisar este AGENTS.md;
2. analisar o PRD;
3. analisar os documentos existentes em `/docs`;
4. identificar inconsistências;
5. identificar requisitos ausentes;
6. propor arquitetura;
7. propor modelo de dados;
8. aguardar autorização antes de implementar alterações estruturais.

---

# 67. Primeira tarefa do agente

Ao iniciar o projeto, NÃO começar imediatamente a criar funcionalidades.

Primeiro:

```text
1. Ler AGENTS.md
2. Ler PRD.md
3. Inspecionar estrutura do projeto
4. Inspecionar dependências existentes
5. Verificar configuração do ambiente
6. Identificar documentos existentes
7. Identificar inconsistências
8. Identificar riscos
9. Propor arquitetura inicial
10. Propor modelo de dados inicial
11. Propor roadmap de implementação
12. Aguardar autorização
```

A primeira execução do agente deverá ser predominantemente de **análise e planejamento**, não de implementação.

---

# 68. Objetivo final

Construir uma plataforma SaaS profissional, segura, escalável e simples de utilizar, capaz de atender pequenos varejistas e evoluir posteriormente para uma plataforma completa de inteligência para o varejo.

O produto deverá buscar a seguinte evolução:

```text
PDV
 ↓
Gestão
 ↓
Dados
 ↓
Analytics
 ↓
Inteligência
 ↓
Recomendação
 ↓
Decisão
```

O objetivo final não é apenas registrar o que aconteceu.

É ajudar o proprietário a entender:

> **O que aconteceu, por que aconteceu e o que ele pode fazer a seguir.**
