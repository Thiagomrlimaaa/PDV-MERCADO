---
name: clean-code-guard
description: Princípios de Código Limpo (Clean Code, SOLID, DRY) para o SmartDesk TO.
---

# Clean Code Guard — SmartDesk TO

Regras para manter a base de código limpa, desacoplada e legível.

## Princípios Chave
- **DRY (Don't Repeat Yourself)**: Evitar duplicação de lógica entre views e consumers. Centralizar regras de negócio em `services.py`.
- **Single Responsibility (SRP)**:
  - Views processam HTTP e retornam JSON/HTML.
  - Consumers gerenciam conexões WebSocket.
  - Models definem dados e validações de modelo.
- **Nomes Expressivos**: Nomes de variáveis e funções explicam sua intenção sem necessidade de comentários redundantes.
