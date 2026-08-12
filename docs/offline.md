# ESPECIFICAÇÃO DE MODO OFFLINE — SaaS PDV

## 1. Objetivo & Diretriz
O PDV deverá continuar operando sem interrupção mesmo que a conexão com a internet caia temporariamente.

```text
Internet Caiu → PDV Vende Normalmente → Dados Salvos em IndexedDB → Internet Retorna → Sincronização Idempotente (`operation_id`)
```

---

## 2. Tecnologias & Estrutura Local
- **Frontend**: Next.js 15, PWA, Service Worker, IndexedDB (`idb` / Dexie.js).
- **Gerenciamento de Conectividade**: Eventos `online` e `offline` do browser com indicador discreto na tela do caixa (`ONLINE`, `OFFLINE`, `SYNCING`, `SYNC_ERROR`).
- **Device ID (`X-Device-ID`)**: Cada terminal de caixa possui um identificador único registrado no tenant.

---

## 3. Estrutura da Fila Local IndexedDB (`sales_queue`)
```typescript
interface OfflineSale {
  operation_id: string; // UUIDv4 gerado antes de salvar
  cash_session_id?: string;
  discount: number;
  items: {
    product_id: string;
    quantity: number;
    unit_price: number;
  }[];
  payments: {
    method: 'CASH' | 'PIX' | 'DEBIT' | 'CREDIT';
    amount: number;
  }[];
  created_at: string;
  synced: boolean;
}
```

---

## 4. Garantias de Idempotência e Retries
1. Toda venda criada offline recebe um `operation_id` único (UUIDv4).
2. Ao reconectar, a `SyncEngine` envia as vendas pendentes para `POST /api/v1/pos/sync/`.
3. O servidor verifica no PostgreSQL se o `operation_id` já foi processado. Se já existir, retorna o registro correspondente sem duplicar venda, pagamento ou baixa de estoque.
4. Após confirmação do servidor (`HTTP 200/201`), o item na fila local é marcado como `synced = true`.

---

## 5. Regras de Negócio Offline
- **Catálogo Local**: O terminal armazena em IndexedDB a lista atualizada de produtos, preços e códigos de barras no momento do login online.
- **Vendas por Dinheiro**: Aceitas normalmente offline.
- **Sessão de Caixa**: Abertura, fechamento local e contagem cega continuam operando e são sincronizados ao reconectar.
- **Expiração da Sessão Offline (TTL)**: Por segurança, sessões offline expiram em 24 horas sem comunicação com o servidor.
