
# REGRAS DE NEGÓCIO

# SaaS PDV — Gestão Inteligente para Pequenos Varejistas

## 1. Objetivo

Este documento define as regras de negócio oficiais do sistema.

O sistema é destinado inicialmente a:

- Mercadinhos
- Minimercados
- Hortifrútis
- Sacolões
- Pequenos supermercados
- Pequenos comércios de alimentos

O sistema deverá permitir que o estabelecimento controle:

- Produtos
- Preços
- Estoque
- Compras
- Fornecedores
- Vendas
- PDV
- Caixas
- Clientes
- Financeiro
- Relatórios
- Indicadores
- Auditoria
- Operação offline
- Inteligência comercial

---

# 2. Princípios fundamentais

## 2.1 Integridade

Nenhuma operação crítica poderá deixar o sistema em estado inconsistente.

Operações de:

- venda;
- pagamento;
- estoque;
- caixa;
- devolução;
- cancelamento;

deverão ser tratadas de forma transacional.

---

## 2.2 Rastreabilidade

Operações relevantes deverão possuir histórico.

O sistema deverá permitir identificar:

- quem realizou;
- quando realizou;
- qual operação realizou;
- qual recurso foi afetado;
- valores anteriores;
- valores posteriores;
- motivo, quando aplicável.

---

## 2.3 Segurança

O frontend nunca será considerado uma camada de segurança.

Toda autorização deverá ser validada no backend.

---

## 2.4 Multi-tenancy

Cada empresa/estabelecimento deverá possuir isolamento lógico completo dos seus dados.

Nenhum usuário poderá acessar dados pertencentes a outro tenant.

---

# 3. Conceitos principais

## Tenant

Representa uma empresa/cliente do SaaS.

Exemplo:

"Mercadinho São José"

---

## Estabelecimento

Representa uma unidade física pertencente ao tenant.

Um tenant poderá futuramente possuir múltiplos estabelecimentos.

---

## Usuário

Pessoa que acessa o sistema.

Exemplos:

- proprietário;
- administrador;
- gerente;
- operador de caixa;
- estoquista.

---

## Caixa

Representa uma sessão operacional de caixa.

Um estabelecimento poderá possuir vários caixas.

---

## Produto

Item comercializado pelo estabelecimento.

Pode ser:

- unidade;
- quilograma;
- grama;
- litro;
- mililitro;
- caixa;
- pacote;
- fardo;
- outra unidade configurável.

---

# 4. Cadastro de empresas

O tenant deverá possuir:

- razão social;
- nome fantasia;
- documento empresarial;
- telefone;
- email;
- endereço;
- configurações;
- status;
- data de criação.

O sistema deverá permitir posteriormente múltiplos estabelecimentos.

---

# 5. Usuários

Cada usuário pertence a um tenant.

Um usuário poderá possuir diferentes permissões.

Perfis iniciais:

### Proprietário

Acesso total ao tenant.

### Administrador

Acesso administrativo.

### Gerente

Acesso gerencial e operacional.

### Caixa

Acesso ao PDV e operações permitidas.

### Estoquista

Acesso a estoque e movimentações permitidas.

---

# 6. Permissões

As permissões devem ser granulares.

Exemplos:

```text
products.read
products.create
products.update
products.delete

sales.create
sales.read
sales.cancel
sales.refund

cash.open
cash.close
cash.supply
cash.withdraw

stock.read
stock.adjust
stock.inventory

purchases.read
purchases.create

customers.read
customers.create
customers.update

reports.read

finance.read
finance.manage

users.read
users.manage

settings.manage
```
