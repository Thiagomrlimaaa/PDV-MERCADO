---
name: idor-testing
description: Prevenção e teste contra vulnerabilidades de Insecure Direct Object References (IDOR).
---

# Prevenção a IDOR — SmartDesk TO

Diretrizes para evitar que usuários acessem dados de chamados de outros usuários por alteração direta de ID.

## Regras
- **Solicitantes**: A busca por chamados deve validar estritamente o identificador UUID do chamado ou utilizar a lista persistida no navegador local (`my-tickets-bar`), garantindo que um solicitante não consiga adulterar parâmetros para ler ou alterar chamados alheios.
- **APIs de Deletar/Editar Mensagens**: Garantir que apenas o remetente autor da mensagem (ou um técnico autenticado) consiga apagar uma mensagem.
