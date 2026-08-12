---
name: frontend-ui-engineering
description: Engenharia de interface de usuário, responsividade avançada, micro-interações e acessibilidade para o SmartDesk TO.
---

# Frontend UI Engineering — SmartDesk TO

Diretrizes de arquitetura de interface e experiência do usuário (UI/UX).

## 1. Design Institucional TJ-TO
- **Paleta de Cores Oficial**:
  - Primary / Header / Sidebar: Navy Blue (`#002b49` / `bg-to-navy`).
  - Accent / Highlights: Amber / Dourado (`#f59e0b` / `text-amber-400`).
  - Status Badges: Novo (`bg-blue-600`), Em Atendimento (`bg-amber-600`), Concluído (`bg-emerald-600`).
  - Alertas / Pulsos: Rose Red (`bg-rose-600 animate-pulse`).

## 2. Componentização & Estilização (Tailwind CSS)
- Utilizar utilitários Tailwind para responsividade (`sm:`, `md:`, `lg:`).
- Evitar emojis de texto brutos; utilizar estritamente ícones vetoriais SVG da biblioteca Lucide Icons (`data-lucide="..."`).
- Garantir transições suaves (`transition-all duration-300`) e efeitos interativos (`hover:scale-105`, `active:scale-95`).

## 3. Micro-interações e Animações
- Usar animações visuais para estados importantes:
  - Notificação de chamado pendente na sidebar (`animate-pulse` com ponto interno `animate-ping`).
  - Botão de chat piscando quando há nova mensagem não lida do servidor.
  - Indicador de gravação de áudio ao vivo.
