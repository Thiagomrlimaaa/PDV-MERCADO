---
name: code-review-excellence
description: Padrões de revisão de código, checagem de erros antes do envio e clareza nas implementações.
---

# Code Review Excellence — SmartDesk TO

Diretrizes para revisão de código e inspeção pré-commit.

## Checklist de Revisão
1. **Sem Regressão**: Alterações não quebraram fluxos existentes (Chat, Notificações da Sidebar, Avaliações).
2. **Qualidade do Código**: Variáveis legíveis, funções coesas e tratamento de exceções adequado (`try/catch` no JS e `try/except` no Python).
3. **Padrão Visual TJ-TO**: Paleta oficial (Sidebar Navy `#002b49`, Amber `#f59e0b`), ícones Lucide vetoriais (sem emojis brutos no chat/painel).
4. **Validação de Testes**: Execução de `python manage.py test apps.chamados.tests` antes do commit.
