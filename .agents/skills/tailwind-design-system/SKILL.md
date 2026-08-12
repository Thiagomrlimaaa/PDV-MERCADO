---
name: tailwind-design-system
description: Sistema de design, tokens de cores e componentes visuais responsivos com Tailwind CSS.
---

# Tailwind Design System — SmartDesk TO

Guia do sistema de design e utilitários visuais.

## 1. Tokens de Cores & Estilos
- **Base Background**: `bg-slate-50` (fundo limpo institucional).
- **Cartões (Cards)**: `uiverse-card bg-white p-6 shadow-sm border border-slate-200/80 rounded-2xl`.
- **Cabeçalho & Sidebar**: `bg-to-navy` (`#002b49`), textos brancos com destaques em `text-amber-400`.

## 2. Modais e Banners
- **Modais Interativos**: `fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4`.
- **Banners Alerta**: `bg-amber-500 text-to-navy p-3 px-6 shadow-sm flex items-center justify-between text-xs font-bold`.

## 3. Utilitários de Animação
- `animate-pulse`: Utilizado para chamados aguardando atendimento, gravação de áudio e botões de ação pendentes.
- `animate-ping`: Ponto indicador de chamado novo / live stream.
- `transition-smooth`: Transições suaves (`transition-all duration-300 ease-in-out`).
