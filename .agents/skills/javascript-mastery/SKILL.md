---
name: javascript-mastery
description: Manipulação de DOM moderna, Event Delegation, Web APIs nativas e assincronismo em JavaScript ES6+.
---

# JavaScript Mastery — SmartDesk TO

Padrões de desenvolvimento JavaScript ES6+ no navegador.

## 1. Event Delegation (Delegação Global de Eventos)
- Utilizar delegação de eventos (`document.addEventListener(...)`) para elementos criados dinamicamente no DOM (como caixas de digitação, botões de ação e modais).
- Previne perda de escutadores quando contêineres são limpos ou recarregados (`innerHTML = ''`).

## 2. Web APIs Nativas & Mídia
- **MediaRecorder API**: Gravação de áudio em tempo real com codificação base64 (`audio/webm`) e envio direto via AJAX/WebSocket.
- **FileReader API**: Leitura de imagens/prints e pré-visualização instantânea antes da submissão.
- **Clipboard API**: Cópia rápida de protocolos com feedback visual.

## 3. Comunicação Assíncrona & WebSockets
- Utilizar a Fetch API nativa com `async/await` e tratamento abrangente de erros (`try/catch`).
- Manter o cliente WebSocket global (`window.globalWsClient`) gerenciado via classe `WebSocketClient` com sistema de subscrição (`subscribe`).
