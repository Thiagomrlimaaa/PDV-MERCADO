# CONTEXTO DO PROJETO — SaaS PDV

## 1. Visão Geral
Este repositório contém a especificação e implementação do **SaaS de Gestão Inteligente para Pequenos Mercados**.

O projeto é voltado a resolver a dor real de gestão operacional e financeira em minimercados, hortifrútis, sacolões e pequenos comércios alimentícios.

---

## 2. Princípios Inegociáveis de Arquitetura & Código
1. **NÃO INVENTAR REQUISITOS**: Qualquer dúvida sobre regra de negócio, tributação ou fluxo comercial deve ser checada no PRD/Documentação ou esclarecida com o proprietário.
2. **Isolamento Total de Multi-tenancy**: O frontend NUNCA é confiado para segurança. Todo endpoint e query no backend DEVE filtrar estritamente por `organization_id`/`tenant_id` derivado do contexto autenticado.
3. **Precisão Monetária Absoluta**: Valores financeiros (preço, custo, troco, margem, total) NUNCA usam `float`. Usam obrigatoriamente `Decimal` (Python) / `NUMERIC` (PostgreSQL).
4. **Vendas & Caixa Transacionais**: Finalizações de venda, sangria, suprimento e movimentações de estoque são executadas em bloco `transaction.atomic()` com rollback em caso de falha.
5. **Idempotência no PDV Offline**: Toda sincronização de venda enviada pelo caixa offline carrega um `operation_id` (UUID). Tentativas duplicadas de envio não geram vendas duplicadas.
6. **Prioridade de UX do PDV**: Velocidade, poucos cliques e operabilidade por teclado (`F2` a `F10`, `ESC`, `ENTER`).

---

## 3. Hierarquia das Fontes de Verdade
1. Instrução explícita do proprietário do projeto
2. `requisitos` / `requisitos.md` (PRD)
3. `regras de negocio.md`
4. `skills stacks.md` & `.agents/skills/`
5. `agents.md`
6. `tasks do projeto.md`
7. Código existente

---

## 4. Estrutura de Pastas e Módulos

```text
SASS PDV/
├── .agents/
│   └── skills/                ← 42 Skills Essenciais importadas do TJ TO
├── agents.md                  ← Diretrizes gerais de codificação e agente
├── ideia.md                   ← Visão e posicionamento do produto
├── project context.md         ← Contexto permanente e regras de ouro
├── skills stacks.md           ← Mapeamento de stack e skills ativas
├── tasks do projeto.md        ← Roadmap em 23 fases de desenvolvimento
├── regras de negocio.md       ← Regras oficiais de negócio
└── requisitos                 ← Documento-base de requisitos (PRD)
```
