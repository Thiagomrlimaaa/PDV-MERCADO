---
name: 04-animations
description: "Este documento define como animações e micro-interações devem ser utilizadas. Movimento existe para guiar o usuário e melhorar a experiência, nunca para distrair ou atrasar a navegação."
---

# 04 - Animations & Motion Design

## Instruções
# FILOSOFIA
Uma boa animação:
✔ Guia o olhar
✔ Explica uma ação
✔ Dá contexto
✔ Cria continuidade
✔ Passa sensação de qualidade e fluidez

Uma animação ruim:
❌ Distrai
❌ Atrasa a navegação do usuário
❌ Causa travamentos de frame (jank)
❌ Polui a interface com movimentos desnecessários

---

# PRINCIPIOS DE MOTION DESIGN

## 1. Duração e Easing
- **Micro-interações (Hover, Clicks, Switches):** 100ms - 200ms (`ease-out`)
- **Transições de Componentes (Modais, Dropdowns, Tooltips):** 200ms - 300ms (`cubic-bezier(0.16, 1, 0.3, 1)`)
- **Transições de Página / Layout:** 300ms - 400ms (`ease-in-out`)
- **Evite Derailed Animations:** Animações superiores a 500ms fazem a aplicação parecer lenta e não responsiva.

## 2. Propriedades Animações (GPU Accelerated)
- **PERMITIDO (Performático - Compositor Thread):**
  - `transform` (`translate3d`, `scale`, `rotate`)
  - `opacity`
  - `filter` (com moderação)
- **PROIBIDO ANIMAR (Provoca Reflow/Repaint custoso):**
  - `width`, `height`, `margin`, `padding`, `top`, `left`, `border-width`

## 3. Framer Motion Protocols
- Utilize `<AnimatePresence>` para montagem e desmontagem fluida de modais, banners e toasts.
- Utilize o prop `layout` ou `layoutId` do Framer Motion para animações automáticas de reordenação e expansão de cards.
- Implemente stagger em listas (`staggerChildren: 0.05`) para aparição sequencial elegante.

## 4. Acessibilidade e Sensibilidade ao Movimento (a11y)
- Respeite sempre a preferência do sistema operativo do usuário:
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```
- No Framer Motion, utilize o hook `useReducedMotion()` para desativar ou simplificar animações para fading simples.
