# REGRAS DE NEGÓCIO OFICIAIS — SaaS PDV

## 1. Regras do Caixa & Venda
1. **Caixa Obrigatório Aberto**: Uma venda só pode ser finalizada se houver uma `CashSession` ativa (`status='OPEN'`) associada ao operador/caixa atual.
2. **Troco e Sangria**: Sangria exige motivo e valor menor ou igual ao saldo disponível em dinheiro no caixa.
3. **Conferência de Caixa Blindada**: No fechamento, o operador informa o valor em dinheiro contado sem ver o valor do sistema (Conferência Cega). O sistema calcula a diferença para auditoria.

## 2. Regras de Estoque & Hortifruti
1. **Invariante de Movimentação**: Saldo de estoque nunca é alterado por update direto. Toda alteração passa por uma `StockMovement` (Entrada, Saída, Ajuste, Perda, Venda).
2. **Produtos Pesáveis**: Produtos vendidos por peso (`is_weighable=True`) aceitam leitura de balança com padrão de código EAN-13 (prefixo `20` ou `21` contendo preço total ou peso).
3. **Produtos Perecíveis**: Registram lote e data de validade com alerta automático ao atingir 15 dias do vencimento.
