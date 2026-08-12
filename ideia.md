# VISÃO DO PRODUTO — SaaS PDV (Gestão Inteligente para Pequenos Varejistas)

## 1. O que é o Produto?
Um sistema SaaS de gestão comercial multi-tenant desenvolvido sob medida para **pequenos varejistas alimentícios** (mercadinhos, minimercados, hortifrútis, sacolões e pequenos supermercados).

O sistema vai muito além de um simples registrador de caixa: é uma **plataforma integrada de operação, gestão e inteligência comercial**.

---

## 2. Qual Problema Resolve?
Pequenos varejistas costumam sofrer com:
1. **Sistemas legados lentos e complexos**, travando a fila no caixa.
2. **Falta de controle de estoque**, resultando em perdas por vencimento/deterioração e rupturas de gôndola.
3. **Falta de previsibilidade financeira**, sem saber margem real de lucro ou produtos que dão prejuízo.
4. **Vulnerabilidade a quedas de internet**, parando as vendas quando a conexão falha.
5. **Decisões baseadas em "achismo"**, sem dados claros sobre o giro de produtos ou comportamento de compras.

---

## 3. Qual é o Diferencial Competitivo?
- **Inteligência de Vendas desde o Dia 1**: Transforma dados brutos de caixa e compras em recomendações claras e acionáveis (ex: "8 produtos correm risco de acabar hoje", "Produto X não vende há 30 dias", "Perdas de Hortifruti subiram 14%").
- **PDV Ultrarrápido & Atalhos de Teclado**: Desenhado para operar em poucos cliques, com suporte total a teclas de atalho (`F2` PIX, `F3` Débito, `F4` Crédito, `F5` Dinheiro, `F10` Finalizar) e balanças de pesagem.
- **Arquitetura Offline-First Resiliente**: O caixa continua vendendo normalmente caso a internet caia (salvando em IndexedDB local) e sincroniza automaticamente via engine idempotente ao reconectar.
- **Suporte Nativo a Hortifruti & Unidades Fracionadas**: Tratamento de produtos pesáveis (KG, g), caixas, dúzias e conversões de unidade com controle rigoroso de perdas por validade/avaria.

---

## 4. Escopo do MVP (O que entra no MVP)
- **Autenticação & Multi-Tenancy**: Isolamento completo por empresa (`tenant_id`), RBAC granular (Proprietário, Administrador, Gerente, Caixa, Estoquista).
- **Módulo de Produtos**: SKUs, códigos de barras, precificação com custo e margem, produtos pesáveis e perecíveis.
- **Módulo de Estoque**: Entradas, saídas, ajustes, perdas, inventário e alertas de estoque mínimo/máximo.
- **Módulo de Compras & Fornecedores**: Pedidos de compra, atualização automática de custo/estoque e histórico de fornecedores.
- **Módulo de PDV & Caixa**: Abertura/Fechamento com conferência blindada, sangria, suprimento, pagamentos múltiplos e troco.
- **Motor Offline-First**: Service Workers + IndexedDB + Fila de Sincronização Idempotente.
- **Dashboard & Analytics**: Faturamento, ticket médio, margem, curva ABC, produtos campeões e produtos parados.
- **Auditoria & Segurança**: Rastreabilidade de ações críticas (quem cancelou, quem fez sangria, quem alterou preço, IP, timestamp).

---

## 5. O que NÃO faz parte do MVP (Fases Futuras)
- IA Generativa / Chatbots avançados
- Modelos complexos de Machine Learning antes de ter histórico confiável
- Aplicativos móveis nativos (iOS/Android)
- Programas de fidelidade avançados / Cashback
- Emissão fiscal direta sem provedor especializado (recomenda-se integração fiscal especializada no futuro)
