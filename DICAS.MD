
Sim. A estrutura que você já criou está  **boa para começar** , mas eu adicionaria alguns documentos antes de deixar o Antigravity iniciar a implementação.

Pelo que aparece na imagem, você já tem:

<pre class="overflow-visible! px-0!" data-start="197" data-end="305"><div class="relative w-full mt-4 mb-1"><div class=""><div class="contents"><div class="relative"><div class="h-full min-h-0 min-w-0"><div class="h-full min-h-0 min-w-0"><div class="border border-token-border-light border-radius-3xl corner-superellipse/1.1 rounded-3xl"><div class="h-full w-full border-radius-3xl bg-(--code-block-surface) corner-superellipse/1.1 overflow-clip rounded-3xl [--code-block-surface:var(--bg-elevated-secondary)] dark:[--code-block-surface:var(--composer-surface-primary)] lxnfua_clipPathFallback"><div class="pointer-events-none absolute end-1.5 top-1 z-2 md:end-2 md:top-1"></div><div class="relative"><div class="pe-11 pt-3"><div class="relative z-0 flex max-w-full"><div id="code-block-viewer" dir="ltr" class="q9tKkq_viewer cm-editor z-10 light:cm-light dark:cm-light flex h-full w-full flex-col items-stretch ͼs ͼ16"><div class="cm-scroller"><pre class="cm-content q9tKkq_readonly m-0"><code><span>SASS PDV/
├── agents.md
├── ideia.md
├── requisitos
├── skills stacks.md
└── tasks do projeto.md</span></code></pre></div></div></div></div></div></div></div></div></div><div class=""><div class=""></div></div></div></div></div></div></pre>

Eu deixaria assim:

<pre class="overflow-visible! px-0!" data-start="327" data-end="982"><div class="relative w-full mt-4 mb-1"><div class=""><div class="contents"><div class="relative"><div class="h-full min-h-0 min-w-0"><div class="h-full min-h-0 min-w-0"><div class="border border-token-border-light border-radius-3xl corner-superellipse/1.1 rounded-3xl"><div class="h-full w-full border-radius-3xl bg-(--code-block-surface) corner-superellipse/1.1 overflow-clip rounded-3xl [--code-block-surface:var(--bg-elevated-secondary)] dark:[--code-block-surface:var(--composer-surface-primary)] lxnfua_clipPathFallback"><div class="pointer-events-none absolute end-1.5 top-1 z-2 md:end-2 md:top-1"></div><div class="relative"><div class="pe-11 pt-3"><div class="relative z-0 flex max-w-full"><div id="code-block-viewer" dir="ltr" class="q9tKkq_viewer cm-editor z-10 light:cm-light dark:cm-light flex h-full w-full flex-col items-stretch ͼs ͼ16"><div class="cm-scroller"><pre class="cm-content q9tKkq_readonly m-0"><code><span>SASS PDV/
│
├── agents.md                 ← regras do agente
├── ideia.md                  ← visão do produto
├── requisitos.md             ← requisitos funcionais
├── skills stacks.md          ← stack + skills
├── tasks do projeto.md       ← roadmap / tarefas
│
├── arquitetura.md            ← NOVO
├── banco de dados.md         ← NOVO
├── design system.md          ← NOVO
├── seguranca.md              ← NOVO
├── api.md                    ← NOVO
├── offline.md                ← NOVO
├── multi tenancy.md          ← NOVO
├── regras de negocio.md      ← NOVO
├── ux fluxos.md              ← NOVO
│
└── adr/
    └── README.md             ← NOVO</span></code></pre></div></div></div></div></div></div></div></div></div><div class=""><div class=""></div></div></div></div></div></div></pre>

### Os mais importantes agora

Eu priorizaria estes  **7 documentos** :

| Documento                | Importância | Objetivo                                     |
| ------------------------ | ------------ | -------------------------------------------- |
| `arquitetura.md`       | 🔴 Alta      | Definir como o sistema será construído     |
| `banco de dados.md`    | 🔴 Alta      | Entidades, relacionamentos e regras do banco |
| `regras de negocio.md` | 🔴 Alta      | Evitar o agente inventar comportamentos      |
| `design system.md`     | 🟠 Alta      | Padronizar toda a UI/UX                      |
| `multi tenancy.md`     | 🔴 Alta      | Isolamento entre empresas                    |
| `offline.md`           | 🔴 Alta      | Estratégia do PDV sem internet              |
| `seguranca.md`         | 🔴 Alta      | OWASP, autenticação, RBAC, auditoria etc.  |

Depois:

<pre class="overflow-visible! px-0!" data-start="1604" data-end="1640"><div class="relative w-full mt-4 mb-1"><div class=""><div class="contents"><div class="relative"><div class="h-full min-h-0 min-w-0"><div class="h-full min-h-0 min-w-0"><div class="border border-token-border-light border-radius-3xl corner-superellipse/1.1 rounded-3xl"><div class="h-full w-full border-radius-3xl bg-(--code-block-surface) corner-superellipse/1.1 overflow-clip rounded-3xl [--code-block-surface:var(--bg-elevated-secondary)] dark:[--code-block-surface:var(--composer-surface-primary)] lxnfua_clipPathFallback"><div class="pointer-events-none absolute end-1.5 top-1 z-2 md:end-2 md:top-1"></div><div class="relative"><div class="pe-11 pt-3"><div class="relative z-0 flex max-w-full"><div id="code-block-viewer" dir="ltr" class="q9tKkq_viewer cm-editor z-10 light:cm-light dark:cm-light flex h-full w-full flex-col items-stretch ͼs ͼ16"><div class="cm-scroller"><pre class="cm-content q9tKkq_readonly m-0"><code><span>api.md
ux fluxos.md
adr/</span></code></pre></div></div></div></div></div></div></div></div></div><div class=""><div class=""></div></div></div></div></div></div></pre>

---

## Mas tem uma coisa importante

Eu  **não criaria esses documentos de forma independente** .

Vamos construir uma cadeia:

<pre class="overflow-visible! px-0!" data-start="1769" data-end="1983"><div class="relative w-full mt-4 mb-1"><div class=""><div class="contents"><div class="relative"><div class="h-full min-h-0 min-w-0"><div class="h-full min-h-0 min-w-0"><div class="border border-token-border-light border-radius-3xl corner-superellipse/1.1 rounded-3xl"><div class="h-full w-full border-radius-3xl bg-(--code-block-surface) corner-superellipse/1.1 overflow-clip rounded-3xl [--code-block-surface:var(--bg-elevated-secondary)] dark:[--code-block-surface:var(--composer-surface-primary)] lxnfua_clipPathFallback"><div class="pointer-events-none absolute end-1.5 top-1 z-2 md:end-2 md:top-1"></div><div class="relative"><div class="pe-11 pt-3"><div class="relative z-0 flex max-w-full"><div id="code-block-viewer" dir="ltr" class="q9tKkq_viewer cm-editor z-10 light:cm-light dark:cm-light flex h-full w-full flex-col items-stretch ͼs ͼ16"><div class="cm-scroller"><pre class="cm-content q9tKkq_readonly m-0"><code><span>ideia.md
    ↓
requisitos.md
    ↓
regras de negocio.md
    ↓
arquitetura.md
    ↓
banco de dados.md
    ↓
api.md
    ↓
offline.md
    ↓
multi tenancy.md
    ↓
design system.md
    ↓
tasks do projeto.md</span></code></pre></div></div></div></div></div></div></div></div></div><div class=""><div class=""></div></div></div></div></div></div></pre>

Assim, uma decisão não contradiz outra.

### Exemplo

Se em `requisitos.md` definirmos:

> O mercado pode ter vários caixas.

Isso impacta:

<pre class="overflow-visible! px-0!" data-start="2126" data-end="2227"><div class="relative w-full mt-4 mb-1"><div class=""><div class="contents"><div class="relative"><div class="h-full min-h-0 min-w-0"><div class="h-full min-h-0 min-w-0"><div class="border border-token-border-light border-radius-3xl corner-superellipse/1.1 rounded-3xl"><div class="h-full w-full border-radius-3xl bg-(--code-block-surface) corner-superellipse/1.1 overflow-clip rounded-3xl [--code-block-surface:var(--bg-elevated-secondary)] dark:[--code-block-surface:var(--composer-surface-primary)] lxnfua_clipPathFallback"><div class="pointer-events-none absolute end-1.5 top-1 z-2 md:end-2 md:top-1"></div><div class="relative"><div class="pe-11 pt-3"><div class="relative z-0 flex max-w-full"><div id="code-block-viewer" dir="ltr" class="q9tKkq_viewer cm-editor z-10 light:cm-light dark:cm-light flex h-full w-full flex-col items-stretch ͼs ͼ16"><div class="cm-scroller"><pre class="cm-content q9tKkq_readonly m-0"><code><span>Banco
 ↓
PDV
 ↓
Usuários
 ↓
Permissões
 ↓
Caixa
 ↓
Offline
 ↓
Sincronização
 ↓
Relatórios</span></code></pre></div></div></div></div></div></div></div></div></div><div class=""><div class=""></div></div></div></div></div></div></pre>

Por isso precisamos definir primeiro os requisitos e regras de negócio.

---

# Eu faria mais uma coisa no seu projeto

Criaria uma pasta:

<pre class="overflow-visible! px-0!" data-start="2369" data-end="2386"><div class="relative w-full mt-4 mb-1"><div class=""><div class="contents"><div class="relative"><div class="h-full min-h-0 min-w-0"><div class="h-full min-h-0 min-w-0"><div class="border border-token-border-light border-radius-3xl corner-superellipse/1.1 rounded-3xl"><div class="h-full w-full border-radius-3xl bg-(--code-block-surface) corner-superellipse/1.1 overflow-clip rounded-3xl [--code-block-surface:var(--bg-elevated-secondary)] dark:[--code-block-surface:var(--composer-surface-primary)] lxnfua_clipPathFallback"><div class="pointer-events-none absolute end-1.5 top-1 z-2 md:end-2 md:top-1"></div><div class="relative"><div class="pe-11 pt-3"><div class="relative z-0 flex max-w-full"><div id="code-block-viewer" dir="ltr" class="q9tKkq_viewer cm-editor z-10 light:cm-light dark:cm-light flex h-full w-full flex-col items-stretch ͼs ͼ16"><div class="cm-scroller"><pre class="cm-content q9tKkq_readonly m-0"><code><span>docs/</span></code></pre></div></div></div></div></div></div></div></div></div><div class=""><div class=""></div></div></div></div></div></div></pre>

E moveria os documentos técnicos para lá:

<pre class="overflow-visible! px-0!" data-start="2431" data-end="2779"><div class="relative w-full mt-4 mb-1"><div class=""><div class="contents"><div class="relative"><div class="h-full min-h-0 min-w-0"><div class="h-full min-h-0 min-w-0"><div class="border border-token-border-light border-radius-3xl corner-superellipse/1.1 rounded-3xl"><div class="h-full w-full border-radius-3xl bg-(--code-block-surface) corner-superellipse/1.1 overflow-clip rounded-3xl [--code-block-surface:var(--bg-elevated-secondary)] dark:[--code-block-surface:var(--composer-surface-primary)] lxnfua_clipPathFallback"><div class="pointer-events-none absolute end-1.5 top-1 z-2 md:end-2 md:top-1"></div><div class="relative"><div class="pe-11 pt-3"><div class="relative z-0 flex max-w-full"><div id="code-block-viewer" dir="ltr" class="q9tKkq_viewer cm-editor z-10 light:cm-light dark:cm-light flex h-full w-full flex-col items-stretch ͼs ͼ16"><div class="cm-scroller"><pre class="cm-content q9tKkq_readonly m-0"><code><span>SASS PDV/
│
├── agents.md
├── ideia.md
│
├── docs/
│   ├── requisitos.md
│   ├── regras de negocio.md
│   ├── arquitetura.md
│   ├── banco de dados.md
│   ├── api.md
│   ├── seguranca.md
│   ├── multi tenancy.md
│   ├── offline.md
│   ├── design system.md
│   ├── ux fluxos.md
│   └── adr/
│
├── skills stacks.md
└── tasks do projeto.md</span></code></pre></div></div></div></div></div></div></div></div></div><div class=""><div class=""></div></div></div></div></div></div></pre>

Isso deixa o projeto muito mais organizado.

---

## E eu adicionaria um arquivo MUITO importante

### `project context.md`

Esse arquivo será o  **contexto permanente do produto** .

Ele deve explicar ao agente:

<pre class="overflow-visible! px-0!" data-start="2993" data-end="3193"><div class="relative w-full mt-4 mb-1"><div class=""><div class="contents"><div class="relative"><div class="h-full min-h-0 min-w-0"><div class="h-full min-h-0 min-w-0"><div class="border border-token-border-light border-radius-3xl corner-superellipse/1.1 rounded-3xl"><div class="h-full w-full border-radius-3xl bg-(--code-block-surface) corner-superellipse/1.1 overflow-clip rounded-3xl [--code-block-surface:var(--bg-elevated-secondary)] dark:[--code-block-surface:var(--composer-surface-primary)] lxnfua_clipPathFallback"><div class="pointer-events-none absolute end-1.5 top-1 z-2 md:end-2 md:top-1"></div><div class="relative"><div class="pe-11 pt-3"><div class="relative z-0 flex max-w-full"><div id="code-block-viewer" dir="ltr" class="q9tKkq_viewer cm-editor z-10 light:cm-light dark:cm-light flex h-full w-full flex-col items-stretch ͼs ͼ16"><div class="cm-scroller"><pre class="cm-content q9tKkq_readonly m-0"><code><span>O que estamos construindo
Para quem
Qual problema resolve
Qual é o diferencial
Qual é o MVP
O que NÃO faz parte do MVP
Quem são os usuários
Como funciona o negócio
Quais são as prioridades</span></code></pre></div></div></div></div></div></div></div></div></div><div class=""><div class=""></div></div></div></div></div></div></pre>

Isso evita que daqui a 2 meses você peça:

> "Crie o módulo de estoque"

e o agente não tenha contexto de  **por que e como o estoque se encaixa no produto** .

---

# Portanto, antes de codificar

Eu deixaria o repositório com:

<pre class="overflow-visible! px-0!" data-start="3423" data-end="3817"><div class="relative w-full mt-4 mb-1"><div class=""><div class="contents"><div class="relative"><div class="h-full min-h-0 min-w-0"><div class="h-full min-h-0 min-w-0"><div class="border border-token-border-light border-radius-3xl corner-superellipse/1.1 rounded-3xl"><div class="h-full w-full border-radius-3xl bg-(--code-block-surface) corner-superellipse/1.1 overflow-clip rounded-3xl [--code-block-surface:var(--bg-elevated-secondary)] dark:[--code-block-surface:var(--composer-surface-primary)] lxnfua_clipPathFallback"><div class="pointer-events-none absolute end-1.5 top-1 z-2 md:end-2 md:top-1"></div><div class="relative"><div class="pe-11 pt-3"><div class="relative z-0 flex max-w-full"><div id="code-block-viewer" dir="ltr" class="q9tKkq_viewer cm-editor z-10 light:cm-light dark:cm-light flex h-full w-full flex-col items-stretch ͼs ͼ16"><div class="cm-scroller"><pre class="cm-content q9tKkq_readonly m-0"><code><span>SASS PDV
│
├── agents.md
├── ideia.md
├── project context.md
├── skills stacks.md
├── tasks do projeto.md
│
└── docs
    ├── requisitos.md
    ├── regras de negocio.md
    ├── arquitetura.md
    ├── banco de dados.md
    ├── api.md
    ├── seguranca.md
    ├── multi tenancy.md
    ├── offline.md
    ├── design system.md
    ├── ux fluxos.md
    │
    └── adr
        └── README.md</span></code></pre></div></div></div></div></div></div></div></div></div><div class=""><div class=""></div></div></div></div></div></div></pre>

**E só depois começamos a implementação.**

Permissões devem ser verificadas no backend.

7. Produtos

Todo produto deverá possuir:

nome;
SKU interno;
código de barras quando aplicável;
categoria;
unidade de medida;
preço de venda;
custo;
estoque;
estoque mínimo;
status;
informações adicionais.
8. Código de barras

Um produto poderá possuir:

código EAN;
código interno;
múltiplos códigos quando necessário.

O sistema deverá evitar duplicidade de códigos dentro do mesmo tenant.

9. Produtos por peso

O sistema deverá suportar produtos vendidos por peso.

Exemplos:

tomate;
banana;
batata;
carne;
queijo.

A quantidade poderá representar:

0,250 kg
0,500 kg
1,350 kg

O cálculo deverá utilizar precisão decimal.

Nunca utilizar float para cálculos financeiros ou de quantidade que exijam precisão.

10. Unidade de medida

Unidades deverão ser configuráveis.

Exemplos:

UN
KG
G
L
ML
CX
PCT
FD

Cada produto possuirá uma unidade principal.

11. Preços

O produto deverá possuir preço de venda.

O sistema deverá permitir futuramente:

preço promocional;
preço por quantidade;
preço por estabelecimento;
histórico de preços.

Alterações de preço deverão ser auditáveis.

12. Custo do produto

O custo deverá representar o valor utilizado para análises de margem.

O sistema deverá suportar futuramente diferentes estratégias de cálculo de custo.

A estratégia escolhida deverá ser documentada antes de implementação.

Nunca assumir uma metodologia contábil/fiscal sem definição.

13. Estoque

O estoque representa a quantidade disponível do produto.

O saldo deverá ser resultado de movimentações.

Tipos de movimentação:

ENTRADA_COMPRA
SAIDA_VENDA
AJUSTE_ENTRADA
AJUSTE_SAIDA
DEVOLUCAO_CLIENTE
DEVOLUCAO_FORNECEDOR
PERDA
AVARIA
INVENTARIO
TRANSFERENCIA
14. Movimentação de estoque

Toda movimentação deverá registrar:

produto;
quantidade;
tipo;
origem;
referência;
usuário;
data;
estabelecimento;
motivo quando aplicável.
15. Ajuste de estoque

Ajustes manuais deverão exigir:

quantidade;
tipo;
motivo;
usuário autorizado.

Ajustes deverão gerar auditoria.

16. Estoque negativo

A política de estoque negativo deverá ser configurável pelo tenant.

Opções:

BLOQUEAR
PERMITIR
PERMITIR_COM_ALERTA

O padrão inicial deverá ser:

BLOQUEAR

A alteração dessa configuração deverá exigir permissão administrativa.

17. Estoque mínimo

Cada produto poderá possuir estoque mínimo.

Quando:

estoque_atual <= estoque_minimo

o sistema poderá gerar alerta.

18. Estoque crítico

Quando o estoque atingir nível crítico, o sistema deverá sinalizar no dashboard.

Exemplo:

Produto: Leite Integral
Estoque: 8
Mínimo: 15
Status: CRÍTICO
19. Produtos sem movimentação

O sistema deverá identificar produtos sem vendas durante determinado período.

Exemplo:

Sem venda há 30 dias
Sem venda há 60 dias
Sem venda há 90 dias

O período deverá ser configurável.

20. Compras

Uma compra deverá possuir:

fornecedor;
estabelecimento;
data;
itens;
quantidade;
custo;
total;
status;
usuário responsável.
21. Recebimento de compra

Ao confirmar o recebimento:

registrar compra;
registrar itens;
atualizar estoque;
atualizar informações de custo quando aplicável;
gerar movimentações;
registrar auditoria.

A operação deverá ser transacional.

22. Fornecedores

Fornecedor deverá possuir:

nome;
documento;
telefone;
email;
endereço;
observações;
status.
23. Venda

Uma venda deverá possuir:

estabelecimento;
caixa;
operador;
itens;
subtotal;
desconto;
acréscimo;
total;
pagamentos;
status;
data;
identificador único.
24. Item da venda

Cada item deverá armazenar o preço utilizado no momento da venda.

Não depender apenas do preço atual do produto.

Exemplo:

Produto atualmente custa:

R$ 10,00

Mas foi vendido anteriormente por:

R$ 8,99

O histórico da venda deverá permanecer em:

R$ 8,99
25. Quantidade

A quantidade deverá suportar valores decimais.

Exemplo:

1
2
0,500
1,250

A precisão deverá ser definida no modelo de dados.

26. Desconto

Desconto poderá existir:

por item;
na venda.

Desconto deverá possuir:

valor;
percentual quando aplicável;
usuário responsável.

Descontos acima do limite configurado poderão exigir permissão de gerente.

27. Cancelamento

Uma venda poderá ser cancelada conforme regras de permissão.

Cancelamento deverá:

registrar motivo;
registrar usuário;
registrar data;
gerar auditoria;
reverter estoque quando aplicável;
ajustar caixa/pagamentos quando aplicável.

Nunca apagar fisicamente uma venda concluída para "desfazer" a operação.

28. Devolução

Devolução deverá ser tratada separadamente de cancelamento.

Devolução poderá:

devolver parte da venda;
devolver venda completa;
gerar entrada no estoque;
gerar impacto financeiro.

As regras deverão ser implementadas de maneira auditável.

29. Pagamentos

O sistema deverá suportar inicialmente:

DINHEIRO
PIX
DEBITO
CREDITO
OUTRO

A arquitetura deverá permitir inclusão futura de novos métodos.

30. Venda com múltiplos pagamentos

Uma venda poderá possuir múltiplos pagamentos.

Exemplo:

Total: R$ 100,00

Dinheiro: R$ 40,00
PIX:      R$ 60,00

A soma dos pagamentos deverá ser validada.

31. Troco

Para pagamento em dinheiro:

troco = valor_recebido - total_devido

O sistema não deverá permitir troco negativo.

32. Caixa

O caixa deverá possuir estados:

FECHADO
ABERTO
EM_FECHAMENTO
33. Abertura de caixa

Para abrir caixa:

usuário autorizado;
estabelecimento;
caixa;
valor inicial;
data/hora.
34. Sangria

Sangria representa retirada de dinheiro do caixa.

Deverá registrar:

valor;
motivo;
usuário;
data;
caixa.
35. Suprimento

Suprimento representa entrada manual de dinheiro no caixa.

Deverá registrar:

valor;
motivo;
usuário;
data;
caixa.
36. Fechamento

No fechamento:

Saldo esperado
vs
Saldo informado

O sistema deverá apresentar:

Esperado: R$ X
Informado: R$ Y
Diferença: R$ Z

A diferença deverá ser registrada.

37. Caixa e vendas

Cada venda deverá estar vinculada ao contexto de caixa correspondente.

Não permitir venda em caixa inexistente ou inválido, salvo regras específicas do modo offline.

38. Clientes

Cadastro de cliente deverá ser opcional para venda comum.

O sistema não deverá obrigar CPF/cadastro para toda venda sem que exista requisito específico.

Cliente poderá possuir:

nome;
documento;
telefone;
email;
endereço;
observações.

Dados pessoais deverão ser tratados conforme legislação aplicável.

39. Promoções

Promoções serão inicialmente tratadas como módulo futuro.

Não implementar regras complexas de promoção no MVP sem definição específica.

40. Relatórios

O sistema deverá possuir indicadores como:

faturamento;
quantidade de vendas;
ticket médio;
produtos mais vendidos;
produtos menos vendidos;
margem estimada;
estoque baixo;
perdas;
vendas por período;
vendas por operador;
vendas por forma de pagamento.
41. Dashboard

O dashboard deverá destacar:

Faturamento
Vendas
Ticket médio
Margem
Produtos mais vendidos
Estoque crítico
Produtos parados
Perdas

O dashboard deve priorizar ações e insights, não apenas gráficos.

42. Inteligência comercial

O sistema deverá futuramente identificar:

produtos com alta demanda;
produtos em queda;
produtos parados;
risco de ruptura;
excesso de estoque;
possíveis perdas;
tendências de vendas;
oportunidades de compra.

Nenhuma recomendação deverá ser apresentada como verdade absoluta quando for apenas uma estimativa.

43. Recomendações

Recomendações deverão apresentar justificativa.

Exemplo:

Comprar mais Água Mineral 500ml.

Motivo:

Média diária: 28 unidades
Estoque atual: 35
Prazo fornecedor: 2 dias
Tendência: alta
44. Offline

O PDV deverá continuar funcionando temporariamente sem internet.

Operações offline deverão ser armazenadas localmente.

Ao retornar a conexão:

PENDING
→ SYNCING
→ SYNCED

Falhas:

FAILED

Conflitos:

CONFLICT
45. Idempotência

Toda operação offline deverá possuir identificador único.

Reenvio da mesma operação não poderá gerar duplicação.

46. Auditoria

Auditar pelo menos:

login;
logout relevante;
criação de usuário;
alteração de permissão;
alteração de preço;
ajuste de estoque;
cancelamento;
devolução;
abertura de caixa;
fechamento;
sangria;
suprimento;
alterações administrativas.
47. Exclusão

Dados críticos não deverão ser excluídos fisicamente.

Preferir:

status = INACTIVE

ou soft delete quando apropriado.

Vendas, pagamentos e movimentações financeiras/estoque não devem ser apagados para corrigir erros.

48. Datas

Todas as entidades relevantes deverão possuir:

created_at
updated_at

Eventos operacionais deverão possuir timestamp próprio.

A aplicação deverá tratar timezone explicitamente.

49. Multi-estabelecimento

A arquitetura deverá permitir que um tenant possua vários estabelecimentos.

Cada estabelecimento deverá possuir:

estoque;
caixas;
usuários autorizados;
configurações;
operações.
50. Regras fiscais

Funcionalidades fiscais deverão ser tratadas como domínio separado.

Não inventar regras tributárias.

Qualquer implementação fiscal deverá ser baseada em requisitos/documentação válidos.

51. Regra de alteração

Sempre que uma regra de negócio mudar:

atualizar este documento;
avaliar impacto;
avaliar banco;
avaliar API;
avaliar frontend;
avaliar testes;
registrar ADR quando necessário.

---

# 2. `arquitetura.md`

```md
# ARQUITETURA
# SaaS PDV — Gestão Inteligente para Pequenos Varejistas

## 1. Objetivo

Definir a arquitetura técnica do SaaS.

A arquitetura deverá priorizar:

- simplicidade;
- segurança;
- confiabilidade;
- escalabilidade;
- manutenção;
- operação offline;
- isolamento multi-tenant;
- performance;
- observabilidade.

---

# 2. Estratégia arquitetural

O sistema utilizará inicialmente:

# MODULAR MONOLITH

Não serão utilizados microsserviços no MVP.

A aplicação será organizada por domínios de negócio.

Motivos:

- menor complexidade operacional;
- menor custo;
- desenvolvimento mais rápido;
- transações simplificadas;
- deploy mais simples;
- melhor adequação ao estágio inicial do produto.

A arquitetura deverá permitir futura extração de serviços caso exista necessidade real.

---

# 3. Visão geral

```text
                         INTERNET
                            |
                         Cloudflare
                            |
                       HTTPS / TLS
                            |
                    Next.js Frontend
                            |
                         REST API
                            |
                     Django / DRF
                            |
        +-------------------+-------------------+
        |                   |                   |
     PostgreSQL           Redis              Celery
        |                   |                   |
        |                   |              Background Jobs
        |
   Persistent Data
4. Frontend

Stack:

Next.js;
React;
TypeScript;
Tailwind CSS;
shadcn/ui;
Radix UI;
TanStack Query;
React Hook Form;
Zod;
Lucide;
Recharts.
5. Backend

Stack:

Python;
Django;
Django REST Framework;
PostgreSQL;
Redis;
Celery.

Bibliotecas auxiliares poderão ser adicionadas somente quando justificadas.

6. Organização do Backend
backend/

├── manage.py
│
├── config/
│   ├── settings/
│   ├── urls.py
│   ├── asgi.py
│   └── celery.py
│
├── apps/
│   │
│   ├── accounts/
│   ├── tenants/
│   ├── users/
│   ├── establishments/
│   │
│   ├── products/
│   ├── categories/
│   ├── units/
│   │
│   ├── inventory/
│   ├── suppliers/
│   ├── purchases/
│   │
│   ├── sales/
│   ├── pos/
│   ├── payments/
│   ├── cash/
│   │
│   ├── customers/
│   ├── finance/
│   │
│   ├── reports/
│   ├── analytics/
│   ├── notifications/
│   └── audit/
│
├── common/
│
└── tests/
7. Responsabilidade dos módulos
accounts

Autenticação.

Responsabilidades:

login;
logout;
sessão;
recuperação;
segurança de autenticação.
tenants

Responsável pela empresa cliente do SaaS.

users

Responsável por:

usuários;
perfis;
permissões;
relacionamentos com estabelecimentos.
establishments

Responsável pelas unidades físicas.

products

Responsável por:

produtos;
preços;
códigos;
status.
categories

Categorias de produtos.

units

Unidades de medida.

inventory

Responsável por:

estoque;
movimentações;
ajustes;
inventários;
perdas.
suppliers

Fornecedores.

purchases

Compras e recebimentos.

sales

Vendas.

pos

Fluxo operacional do PDV.

payments

Pagamentos.

cash

Caixas:

abertura;
fechamento;
sangria;
suprimento.
customers

Clientes.

finance

Contas e informações financeiras que forem necessárias ao produto.

reports

Relatórios.

analytics

Indicadores e processamento analítico.

notifications

Notificações e alertas.

audit

Auditoria.

8. Fluxo de requisição
Browser
   |
   v
Next.js
   |
   v
API
   |
   v
Authentication
   |
   v
Tenant Resolution
   |
   v
Permission Check
   |
   v
Serializer
   |
   v
Service
   |
   v
ORM
   |
   v
PostgreSQL
9. Camadas

A aplicação deverá separar:

Presentation
Application
Domain
Infrastructure

Mas sem criar abstrações artificiais.

Exemplo:

API/View
   ↓
Serializer
   ↓
Service
   ↓
Domain rules
   ↓
ORM
10. Transações

Operações críticas utilizarão:

transaction.atomic()

Principalmente:

venda;
pagamento;
estoque;
compra;
fechamento de caixa;
devolução.
11. Concorrência

Operações críticas de estoque e caixa deverão considerar concorrência.

Quando necessário utilizar:

database locks;
select_for_update;
transactions;
idempotency keys.
12. Multi-tenancy

Modelo inicial:

Shared Database / Shared Schema / Tenant ID

Todas as entidades de negócio relevantes terão referência ao tenant.

Exemplo:

tenant_id

A aplicação deverá determinar o tenant a partir do contexto autenticado.

Nunca confiar em:

tenant_id enviado pelo frontend

sem validação.

13. Isolamento

Todas as queries de domínio deverão respeitar tenant.

Exemplo conceitual:

Product.objects.filter(
    tenant=current_tenant
)

Não permitir consultas globais de dados de negócio sem justificativa.

14. Cache

Redis poderá ser utilizado para:

cache;
rate limiting;
locks;
Celery;
sessões quando apropriado.

Nunca utilizar cache como fonte definitiva de dados comerciais.

15. Celery

Celery será utilizado para:

relatórios pesados;
processamento analítico;
notificações;
tarefas periódicas;
sincronizações;
processamento assíncrono.
16. Offline

O frontend do PDV será PWA.

Componentes:

React
 ↓
Service Worker
 ↓
IndexedDB
 ↓
Local Operation Queue
 ↓
Sync Engine
 ↓
REST API
 ↓
PostgreSQL
17. Dados locais

O IndexedDB deverá armazenar apenas o necessário para operação offline.

Exemplos:

produtos necessários;
preços;
configurações;
carrinho;
operações pendentes;
identificadores de sincronização.

Não armazenar dados sensíveis desnecessariamente.

18. Sincronização

Cada operação terá:

operation_id
device_id
tenant_id
created_at
type
payload
status

Estados:

PENDING
SYNCING
SYNCED
FAILED
CONFLICT
19. Idempotência

A API deverá reconhecer operações já processadas.

Exemplo:

Idempotency-Key:
550e8400-e29b-41d4-a716-446655440000

Se a mesma operação chegar novamente:

não duplicar operação
20. Conflitos

Conflitos de sincronização deverão possuir estratégia definida por domínio.

Não utilizar automaticamente:

last write wins

para operações financeiras ou estoque sem avaliar o domínio.

21. API

API REST versionada.

Exemplo:

/api/v1/

Estrutura:

/api/v1/auth/
/api/v1/products/
/api/v1/inventory/
/api/v1/sales/
/api/v1/cash/
/api/v1/purchases/
/api/v1/customers/
/api/v1/reports/
22. Documentação da API

Utilizar OpenAPI.

A API deverá possuir:

schemas;
endpoints;
autenticação;
erros;
parâmetros;
respostas.
23. Autenticação

A arquitetura deverá utilizar mecanismo seguro de autenticação adequado ao frontend/API.

Requisitos:

HTTPS;
cookies seguros quando utilizados;
HttpOnly quando apropriado;
SameSite;
expiração;
revogação;
proteção contra CSRF quando aplicável.

Não armazenar credenciais sensíveis em localStorage sem justificativa.

24. Autorização

RBAC.

Exemplo:

OWNER
ADMIN
MANAGER
CASHIER
STOCK

Além dos perfis, o sistema deverá possuir permissões granulares.

25. Auditoria

Eventos críticos serão registrados em tabela própria.

O módulo de auditoria não deverá depender exclusivamente dos logs técnicos.

Logs técnicos e auditoria de negócio são conceitos diferentes.

26. Observabilidade

Utilizar:

Sentry;
logs estruturados;
Request ID;
health checks;
métricas.

Monitorar:

erros;
latência;
queries;
sincronização;
filas;
disponibilidade.
27. Frontend — arquitetura
frontend/

├── app/
├── components/
│   ├── ui/
│   └── business/
├── features/
│   ├── auth/
│   ├── products/
│   ├── inventory/
│   ├── pos/
│   ├── sales/
│   ├── cash/
│   ├── purchases/
│   ├── reports/
│   └── dashboard/
├── lib/
├── hooks/
├── services/
├── schemas/
├── types/
└── offline/
28. Estado do frontend

Estado servidor:

TanStack Query

Estado local:

React State

Estado offline:

IndexedDB

Não introduzir Redux sem necessidade.

29. Design System

Todos os componentes deverão seguir:

tokens;
tipografia;
cores;
espaçamento;
radius;
sombras;
motion.

Não criar componentes visuais isolados sem necessidade.

30. Segurança

Camadas:

Cloudflare
 ↓
HTTPS
 ↓
Application Security
 ↓
Authentication
 ↓
Authorization
 ↓
Tenant Isolation
 ↓
Database Constraints
 ↓
Audit
31. Backup

Banco deverá possuir:

backup automático;
retenção;
cópia externa;
criptografia;
teste de restauração.
32. Deploy

Ambientes:

development
staging
production

Nenhuma mudança deverá ser testada diretamente em produção.

33. CI/CD

Pipeline:

Git Push
 ↓
Lint
 ↓
Type Check
 ↓
Tests
 ↓
Security
 ↓
Build
 ↓
E2E
 ↓
Deploy
34. Docker

Desenvolvimento deverá possuir ambiente reproduzível.

Serviços:

frontend
backend
postgres
redis
worker
35. Escalabilidade

O MVP deverá ser verticalmente simples.

Escalabilidade futura:

Load Balancer
       |
   Backend replicas
       |
   PostgreSQL
       |
     Redis

Não implementar infraestrutura complexa antes de existir necessidade.

36. Princípio arquitetural

Preferir:

Modularidade
>
Complexidade
Confiabilidade
>
Novidade
Simplicidade
>
Overengineering
37. Critério para novas tecnologias

Antes de adicionar tecnologia:

problema;
benefício;
custo;
manutenção;
segurança;
impacto arquitetural.

Sem justificativa, não adicionar.


---

# 3. `banco de dados.md`

Aqui está a parte mais importante. Eu faria o banco pensando desde já em **multi-tenant + múltiplos estabelecimentos + múltiplos caixas + estoque + PDV + auditoria + offline**, mas sem transformar o MVP em um monstro.

```md
# BANCO DE DADOS
# SaaS PDV — Gestão Inteligente para Pequenos Varejistas

## 1. Banco principal

PostgreSQL.

Requisitos:

- integridade referencial;
- constraints;
- índices;
- transactions;
- UUID;
- timestamps;
- Decimal/Numeric;
- foreign keys;
- soft delete quando apropriado.

---

# 2. Convenções

Todas as tabelas principais deverão possuir:

```text
id
created_at
updated_at

Identificadores deverão utilizar UUID quando apropriado.

Valores monetários:

NUMERIC(12,2)

Quantidades:

NUMERIC(14,3)

A precisão poderá ser ajustada conforme domínio.

3. TENANTS
tenants

Representa o cliente do SaaS.

Campos:

id
name
legal_name
tax_document
email
phone
status
timezone
created_at
updated_at

Status:

TRIAL
ACTIVE
SUSPENDED
CANCELLED
4. ESTABLISHMENTS
establishments

Unidades físicas do tenant.

Campos:

id
tenant_id
name
code
legal_name
tax_document
email
phone

address_line
number
complement
neighborhood
city
state
postal_code

status

created_at
updated_at

Relacionamento:

tenant 1:N establishments
5. USERS
users

Usuários do sistema.

Campos:

id
tenant_id
name
email
password_hash
phone
status
last_login_at
created_at
updated_at

Status:

ACTIVE
INACTIVE
BLOCKED
6. ROLES
roles

Perfis.

Campos:

id
tenant_id nullable
name
description
is_system
created_at
updated_at

Perfis de sistema:

OWNER
ADMIN
MANAGER
CASHIER
STOCK
7. PERMISSIONS
permissions

Permissões disponíveis.

Campos:

id
code
name
description
module

Exemplo:

products.read
products.create
sales.create
sales.cancel
cash.open
cash.close
stock.adjust
8. ROLE_PERMISSIONS
role_permissions

Relacionamento:

role_id
permission_id
9. USER_ROLES
user_roles

Relacionamento:

user_id
role_id
10. USER_ESTABLISHMENTS
user_establishments

Define em quais estabelecimentos o usuário pode atuar.

Campos:

user_id
establishment_id
11. CATEGORIES
categories

Campos:

id
tenant_id
name
description
status
created_at
updated_at
12. UNITS
units

Unidades de medida.

Campos:

id
tenant_id nullable
code
name
decimal_places
is_system
created_at
updated_at

Exemplos:

UN
KG
G
L
ML
CX
PCT
FD
13. PRODUCTS
products

Campos:

id
tenant_id
category_id
name
description
sku
unit_id

cost_price
sale_price

minimum_stock
maximum_stock

allow_negative_stock
status

created_at
updated_at

Status:

ACTIVE
INACTIVE
14. PRODUCT_BARCODES
product_barcodes

Permite múltiplos códigos.

Campos:

id
tenant_id
product_id
barcode
type
is_primary
created_at
updated_at

Tipos:

EAN
UPC
INTERNAL
OTHER

Constraint:

barcode único por tenant
15. PRODUCT_PRICES
product_prices

Histórico/configuração de preços.

Campos:

id
tenant_id
product_id
establishment_id nullable

price
cost

valid_from
valid_until

created_by

created_at

Isso permite histórico.

16. STOCKS
stocks

Saldo atual do produto por estabelecimento.

Campos:

id
tenant_id
establishment_id
product_id

quantity
reserved_quantity

created_at
updated_at

Constraint:

tenant_id + establishment_id + product_id

deve ser único.

17. STOCK_MOVEMENTS
stock_movements

Livro de movimentações.

Campos:

id
tenant_id
establishment_id
product_id

type

quantity
previous_quantity
new_quantity

reference_type
reference_id

reason

user_id

created_at

Tipos:

PURCHASE
SALE
SALE_CANCEL
CUSTOMER_RETURN
SUPPLIER_RETURN
ADJUSTMENT_IN
ADJUSTMENT_OUT
LOSS
DAMAGE
INVENTORY
TRANSFER_IN
TRANSFER_OUT
18. INVENTORIES
inventories

Inventários físicos.

Campos:

id
tenant_id
establishment_id
status
started_at
finished_at
created_by
finished_by
created_at
updated_at

Status:

DRAFT
IN_PROGRESS
COMPLETED
CANCELLED
19. INVENTORY_ITEMS
inventory_items

Campos:

id
inventory_id
product_id
expected_quantity
counted_quantity
difference
created_at
updated_at
20. SUPPLIERS
suppliers

Campos:

id
tenant_id
name
legal_name
tax_document
email
phone

address_line
number
complement
neighborhood
city
state
postal_code

status

created_at
updated_at
21. PURCHASES
purchases

Campos:

id
tenant_id
establishment_id
supplier_id

status

subtotal
discount
additional_cost
total

purchase_date

created_by
received_by
received_at

created_at
updated_at

Status:

DRAFT
RECEIVED
CANCELLED
22. PURCHASE_ITEMS
purchase_items

Campos:

id
purchase_id
product_id

quantity
unit_cost
total_cost

created_at
updated_at
23. CUSTOMERS
customers

Campos:

id
tenant_id

name
document
email
phone

address_line
number
complement
neighborhood
city
state
postal_code

status

created_at
updated_at
24. SALES
sales

Campos:

id
tenant_id
establishment_id
cash_register_session_id
user_id

status

subtotal
discount
additional
total

customer_id nullable

sale_number

offline_operation_id nullable

sold_at

created_at
updated_at

Status:

PENDING
COMPLETED
CANCELLED
PARTIALLY_REFUNDED
REFUNDED
25. SALE_ITEMS
sale_items

Campos:

id
sale_id
product_id

quantity

unit_price
discount
additional

total

cost_at_sale

created_at
updated_at

Importante:

unit_price representa o preço aplicado no momento da venda.

Não depender do preço atual do produto.

26. PAYMENTS
payments

Campos:

id
tenant_id
sale_id

method

amount

reference
status

paid_at

created_at
updated_at

Métodos:

CASH
PIX
DEBIT
CREDIT
OTHER
27. CASH_REGISTERS
cash_registers

Representa o caixa físico/lógico.

Campos:

id
tenant_id
establishment_id

name
code

status

created_at
updated_at
28. CASH_REGISTER_SESSIONS
cash_register_sessions

Representa uma abertura de caixa.

Campos:

id
tenant_id
establishment_id
cash_register_id
opened_by

opening_amount

status

opened_at
closed_at

closed_by

expected_amount
counted_amount
difference

created_at
updated_at

Status:

OPEN
CLOSING
CLOSED
29. CASH_MOVEMENTS
cash_movements

Campos:

id
tenant_id
establishment_id
cash_register_session_id

type

amount

reference_type
reference_id

reason

user_id

created_at

Tipos:

SALE
REFUND
SUPPLY
WITHDRAWAL
OPENING
ADJUSTMENT
30. RETURNS
returns

Devoluções.

Campos:

id
tenant_id
establishment_id
sale_id

type
status

total

reason

created_by
created_at
updated_at
31. RETURN_ITEMS
return_items

Campos:

id
return_id
sale_item_id
product_id

quantity
unit_price
total

created_at
32. AUDIT_LOGS
audit_logs

Campos:

id
tenant_id

user_id

action
entity_type
entity_id

old_values
new_values

ip_address
user_agent
request_id

created_at

old_values e new_values poderão utilizar JSONB.

33. DEVICES
devices

Representa dispositivos autorizados para operação.

Campos:

id
tenant_id
establishment_id

device_identifier
name
type

status

last_sync_at

created_at
updated_at

Tipos:

POS
DESKTOP
TABLET
MOBILE
OTHER
34. OFFLINE_OPERATIONS
offline_operations

Fila de operações offline.

Campos:

id

tenant_id
device_id

operation_id
operation_type

payload

status

attempts

last_error

created_at
processed_at
updated_at

Status:

PENDING
PROCESSING
SYNCED
FAILED
CONFLICT

Constraint:

tenant_id + operation_id

deve ser único.

35. NOTIFICATIONS
notifications

Campos:

id
tenant_id
user_id

type
title
message

read_at

created_at
36. PRODUCT_ALERTS
product_alerts

Alertas comerciais.

Campos:

id
tenant_id
establishment_id
product_id

type
severity

title
message

status

created_at
resolved_at

Tipos:

LOW_STOCK
OUT_OF_STOCK
NO_SALES
HIGH_DEMAND
LOSS
37. ANALYTICS_DAILY
analytics_daily

Tabela para agregações.

Campos:

id
tenant_id
establishment_id
date

sales_count
sales_total

items_sold

average_ticket

estimated_cost
estimated_margin

created_at
updated_at

Não utilizar essa tabela como fonte primária da verdade.

Ela serve para analytics.

38. ANALYTICS_PRODUCT_DAILY
analytics_product_daily

Campos:

id
tenant_id
establishment_id
product_id
date

quantity_sold
sales_total
estimated_cost
estimated_margin

created_at
updated_at
39. RELACIONAMENTOS PRINCIPAIS
TENANT
 │
 ├── USERS
 │
 ├── ESTABLISHMENTS
 │       │
 │       ├── STOCKS
 │       ├── CASH_REGISTERS
 │       ├── SALES
 │       ├── PURCHASES
 │       └── INVENTORIES
 │
 ├── PRODUCTS
 │       │
 │       ├── PRODUCT_BARCODES
 │       ├── PRODUCT_PRICES
 │       └── STOCK_MOVEMENTS
 │
 ├── SUPPLIERS
 │
 ├── CUSTOMERS
 │
 └── AUDIT_LOGS
40. RELACIONAMENTO DE VENDA
SALE
 │
 ├── SALE_ITEMS
 │       │
 │       └── PRODUCT
 │
 ├── PAYMENTS
 │
 ├── CUSTOMER
 │
 └── CASH_REGISTER_SESSION
41. RELACIONAMENTO DE COMPRA
PURCHASE
 │
 ├── SUPPLIER
 │
 └── PURCHASE_ITEMS
        │
        └── PRODUCT

Ao receber:

PURCHASE
 ↓
PURCHASE_ITEMS
 ↓
STOCK_MOVEMENTS
 ↓
STOCK
42. RELACIONAMENTO DE ESTOQUE
PRODUCT
   |
   +---- STOCK
   |
   +---- STOCK_MOVEMENTS
   |
   +---- INVENTORY_ITEMS
43. Relacionamento de caixa
CASH_REGISTER
       |
       └── CASH_REGISTER_SESSION
                    |
                    ├── SALES
                    |
                    └── CASH_MOVEMENTS
44. Índices obrigatórios

Criar índices para consultas frequentes.

Exemplos:

products(tenant_id)
products(tenant_id, sku)

product_barcodes(tenant_id, barcode)

stocks(tenant_id, establishment_id, product_id)

stock_movements(tenant_id, product_id, created_at)

sales(tenant_id, establishment_id, sold_at)

sales(tenant_id, sale_number)

sale_items(sale_id)

payments(sale_id)

purchases(tenant_id, establishment_id, purchase_date)

cash_register_sessions(
    tenant_id,
    establishment_id,
    status
)

audit_logs(
    tenant_id,
    created_at
)

offline_operations(
    tenant_id,
    operation_id
)

Os índices deverão ser avaliados conforme queries reais.

Não criar índices indiscriminadamente.

45. Constraints

Implementar constraints para:

valores não negativos quando aplicável;
quantidades válidas;
foreign keys;
unicidade;
status válidos;
códigos únicos;
operação offline única;
relacionamento tenant consistente quando possível.
46. Integridade de Tenant

Uma preocupação crítica é impedir relações entre entidades de tenants diferentes.

Exemplo proibido:

Tenant A
Product A

Tenant B
Sale B

Uma venda de B nunca poderá possuir produto de A.

A aplicação deverá garantir isso e o modelo deverá utilizar estratégias de integridade adequadas.

47. Exclusão

Evitar cascade delete em entidades críticas.

Especialmente:

sales
payments
stock_movements
cash_movements
audit_logs

não deverão desaparecer simplesmente porque uma entidade relacionada foi desativada.

48. Soft Delete

Pode ser utilizado em:

produtos;
clientes;
fornecedores;
usuários;
categorias.

Não utilizar soft delete indiscriminadamente em eventos históricos.

49. Histórico

Valores históricos deverão ser preservados.

Exemplo:

Uma venda deverá manter:

preço aplicado
custo no momento
desconto
quantidade

Mesmo que o produto seja alterado posteriormente.

50. JSONB

JSONB poderá ser utilizado para:

metadata;
payload offline;
valores de auditoria;
configurações flexíveis.

Não utilizar JSONB para substituir modelagem relacional quando os dados forem fundamentais para consultas e integridade.

51. Migrações

Todas as alterações deverão ocorrer por migrations.

Nunca alterar schema diretamente em produção.

Fluxo:

Model
 ↓
Migration
 ↓
Test
 ↓
Review
 ↓
Deploy
52. Backup

O banco deverá possuir:

backup automático;
retenção;
armazenamento externo;
criptografia;
restauração testada.
53. Performance

Antes de otimizar:

medir;
identificar query;
analisar plano;
criar índice se necessário;
revisar ORM.

Não utilizar cache para mascarar query mal projetada.

54. Fonte da verdade

As tabelas transacionais são a fonte primária:

sales
sale_items
payments
stock_movements
cash_movements
purchases
purchase_items

As tabelas analíticas são derivadas:

analytics_daily
analytics_product_daily

Se houver divergência:

dados transacionais
>
analytics
55. Regra crítica

Nunca alterar diretamente:

sales
payments
stock_movements
cash_movements

para corrigir dados.

Correções deverão gerar operações compensatórias ou processos de correção devidamente auditados.

56. Evolução futura

O banco deverá permitir futuramente:

múltiplas lojas;
transferência entre lojas;
promoções;
preços por estabelecimento;
fidelidade;
contas a pagar;
contas a receber;
integração fiscal;
integrações com fornecedores;
marketplaces;
delivery;
IA;
previsão de demanda.

Essas funcionalidades não devem ser implementadas antecipadamente sem necessidade.


---

## Agora temos uma base muito mais séria

Com esses três arquivos, sua estrutura passa a ficar assim:

```text
SASS PDV/
│
├── agents.md
├── ideia.md
├── project context.md
├── skills stacks.md
├── tasks do projeto.md
│
└── docs/
    │
    ├── requisitos.md
    ├── regras de negocio.md
    ├── arquitetura.md
    ├── banco de dados.md
    ├── api.md
    ├── seguranca.md
    ├── multi tenancy.md
    ├── offline.md
    ├── design system.md
    ├── ux fluxos.md
    │
    └── adr/
Uma decisão importante que tomei aqui

Eu não coloquei 50 tabelas desnecessárias no banco. A estrutura acima já contempla o núcleo do produto:

Empresa → Loja → Usuário → Produto → Estoque → Compra → Venda → Pagamento → Caixa → Auditoria → Offline → Analytics.

Isso é suficiente para construirmos um MVP muito forte e, ao mesmo tempo, deixar espaço para evolução.

E há uma sequência que eu recomendo seguir daqui para frente:

requisitos.md → regras de negocio.md → arquitetura.md → banco de dados.md → multi tenancy.md → offline.md → api.md → design system.md → ux fluxos.md → tasks do projeto.md.
```
