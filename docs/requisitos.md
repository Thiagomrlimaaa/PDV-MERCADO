# PRD — SaaS de Gestão Inteligente para Pequenos Mercados

**Versão:** 1.0  
**Status:** Documento-base de requisitos  
**Tipo:** SaaS Multi-tenant  
**Público-alvo:** Pequenos mercados, minimercados, hortifrútis, sacolões e pequenos supermercados  

---

# 1. Visão do Produto

O sistema será uma plataforma SaaS de gestão para pequenos estabelecimentos varejistas, inicialmente focada em mercados, minimercados e hortifrútis.

O produto terá como núcleo:
* PDV (Ponto de Venda);
* Controle de estoque;
* Compras & Fornecedores;
* Caixa (Abertura, Sangria, Suprimento, Fechamento);
* Financeiro (Contas a pagar/receber, Fluxo de caixa);
* Relatórios e Dashboard gerencial;
* Análise de vendas e Alertas inteligentes;
* Operação offline-first.

---

# 2. Requisitos Funcionais Principais

## RF-001 — Cadastro de Tenant / Empresa
- Multi-tenancy lógico isolado com Razão Social, CNPJ, Endereço e Configurações Comerciais.

## RF-002 — Usuários e RBAC
- Perfis: Proprietário, Administrador, Gerente, Caixa, Estoquista.
- Controle granular de permissões por módulo e ação no backend.

## RF-003 — Cadastro de Produtos & Hortifruti
- SKU, Código de barras, Categoria, Unidade de medida (UN, KG, G, CX, DZ).
- Precificação com Custo, Preço de Venda e Margem Bruta automática.
- Suporte a produtos pesáveis (balança) e perecíveis (controle de validade).

## RF-004 — Estoque & Perdas
- Movimentação rastreável de Entrada, Saída, Ajuste, Inventário e Perdas (vencimento, avaria, quebra).
- Alertas de Estoque Mínimo, Máximo e Ruptura iminente.

## RF-005 — Compras & Fornecedores
- Cadastro de fornecedores, Pedidos de compra e atualização transacional do custo médio ponderado.

## RF-006 — PDV Ultrarrápido & Operação Offline
- Leitura de código de barras, busca por nome, pesagem, desconto, cancelamento.
- Atalhos de teclado (`F2` a `F10`, `ESC`, `ENTER`).
- Vendas salvas em `IndexedDB` no browser durante queda de internet e sincronizadas via queue idempotente com `operation_id` ao reconectar.

## RF-007 — Formas de Pagamento & Caixa
- Dinheiro, PIX, Débito, Crédito, Múltiplos pagamentos e cálculo automático de Troco.
- Conferência de caixa blindada (Valor Esperado vs Informado no Fechamento).

## RF-008 — Dashboard & Inteligência Comercial
- Faturamento, Ticket Médio, Margem Bruta, Curva ABC, Giro de Estoque e Produtos Parados.

## RF-009 — Auditoria Rigorosa
- Registro automático de ações críticas (alteração de preço, sangria, cancelamento de venda, alteração de permissão) com Usuário, Tenant, IP, Timestamp e valores anterior/novo.
