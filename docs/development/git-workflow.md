# Guia de Workflow Git & Padronização de Commits

Este documento define o fluxo oficial de trabalho com Git e GitHub para o projeto **SaaS PDV**, garantindo integração contínua, histórico limpo e ausência de conflitos no desenvolvimento colaborativo.

---

## 1. Estrutura de Branches

- `main`: Branch de código estável em produção. **Nenhum desenvolvedor deve fazer commit direto na `main`.**
- `develop`: Branch de integração ativa. Todas as novas funcionalidades e correções são mescladas aqui via Pull Request.
- `feature/*`: Branches temporárias para desenvolvimento de novas funcionalidades (ex: `feature/pdv-checkout`, `feature/product-search`).
- `fix/*`: Branches temporárias para correção de bugs (ex: `fix/inventory-calculation`, `fix/login-jwt`).
- `refactor/*`: Branches para melhorias estruturais sem alteração de funcionalidade.

---

## 2. Padrão de Commits (Conventional Commits)

Todos os commits devem seguir a convenção internacional:

```text
tipo: descrição clara em português no imperativo
```

### Tipos Permitidos:
- `feat:` Nova funcionalidade para o usuário (ex: `feat: adiciona busca por código de barras no PDV`)
- `fix:` Correção de bug (ex: `fix: corrige cálculo de troco no modal de pagamento`)
- `refactor:` Alteração de código que não corrige bug nem adiciona funcionalidade (ex: `refactor: reorganiza serviços de venda em apps/sales`)
- `style:` Ajustes visuais, CSS, Tailwind ou espaçamentos sem alterar lógica (ex: `style: ajusta paleta de cores do dashboard`)
- `docs:` Alterações na documentação (ex: `docs: adiciona guia de desenvolvimento colaborativo`)
- `test:` Adição ou ajuste de testes automatizados (ex: `test: adiciona testes de integração para fechamento de caixa`)
- `chore:` Atualizações de dependências, builds ou configurações internas (ex: `chore: atualiza pacotes do Next.js`)

---

## 3. Passo a Passo Diário de Trabalho

### Passo 1: Atualizar a branch `develop`
Antes de iniciar qualquer nova tarefa:
```bash
git checkout develop
git pull origin develop
```

### Passo 2: Criar a branch da funcionalidade
```bash
git checkout -b feature/nome-da-sua-feature
```

### Passo 3: Desenvolver e Fazer Commits Frequentes
```bash
git add .
git commit -m "feat: adiciona componente de tabela de produtos"
```

### Passo 4: Enviar a Branch para o GitHub
```bash
git push -u origin feature/nome-da-sua-feature
```

### Passo 5: Abrir Pull Request (PR)
1. Vá até o repositório no GitHub: `https://github.com/Thiagomrlimaaa/PDV-MERCADO`
2. Abra um **Pull Request** da sua branch para `develop`.
3. Preencha o template de PR detalhando o que foi feito.
4. Peça o Code Review do outro desenvolvedor.
5. Após aprovação, realize o **Merge** na branch `develop`.

---

## 4. Resolução de Conflitos

Se ocorrer conflito ao sincronizar com a `develop`:

1. Nunca force o push (`--force` é proibido).
2. Atualize a branch `develop` localmente:
   ```bash
   git checkout develop
   git pull origin develop
   ```
3. Faça o rebase ou merge da `develop` na sua branch:
   ```bash
   git checkout feature/sua-feature
   git merge develop
   ```
4. Abra os arquivos em conflito no VS Code e analise manualmente as alterações do seu colega.
5. Após resolver, execute os testes unitários para garantir que nada foi quebrado:
   - Backend: `pytest`
   - Frontend: `npm run type-check`
6. Finalize a resolução:
   ```bash
   git add .
   git commit -m "fix: resolve conflitos com a branch develop"
   git push origin feature/sua-feature
   ```
