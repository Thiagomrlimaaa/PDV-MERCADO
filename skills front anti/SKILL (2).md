---
name: 02-design-system
description: "Guia completo e diretrizes de desenvolvimento para 02 - Design System."
---

# 02 - Design System

## Instruções
# Objetivo

Criar interfaces que sejam:

• Elegantes

• Modernas

• Consistentes

• Escaláveis

• Acessíveis

• Minimalistas

• Premium

Todo componente deve parecer fazer parte do mesmo sistema.

Nunca misture estilos diferentes.

---

# Filosofia

Menos é mais.

Toda interface deve transmitir:

✔ Clareza

✔ Organização

✔ Leveza

✔ Hierarquia

✔ Confiança

✔ Profissionalismo

Evite excesso de efeitos.

Evite excesso de cores.

Evite excesso de informações.

---

# Inspirações

As decisões visuais devem ser inspiradas em:

• Stripe

• Linear

• Vercel

• Apple

• Notion

• Raycast

• Clerk

• GitHub

• Arc Browser

• Framer

Inspirar-se.

Nunca copiar.

---

# Grid

Sempre utilizar Grid de 8 pontos.

Todos os espaçamentos devem ser múltiplos de:

4

8

12

16

20

24

32

40

48

64

80

96

Jamais utilizar espaçamentos aleatórios.

---

# Containers

Mobile

100%

Tablet

768px

Desktop

1280px

Large Desktop

1440px

Ultra Wide

1600px

Nunca deixar conteúdo muito largo.

---

# Espaçamento

Sempre utilizar:

Padding interno consistente.

Espaçamento vertical maior que horizontal.

White Space generoso.

Nunca deixar elementos "grudados".

---

# Border Radius

Preferência:

Buttons

10px

Cards

16px

Inputs

10px

Dialogs

20px

Sheets

20px

Modals

20px

Nunca misturar muitos raios diferentes.

---

# Bordas

Sempre discretas.

Utilizar:

1px

Border Neutral

Nunca bordas muito escuras.

---

# Sombras

Poucas.

Muito suaves.

Nunca utilizar sombras exageradas.

Preferência:

Shadow XS

Shadow SM

Shadow MD

Shadow LG apenas em Modals.

---

# Tipografia

Prioridade:

1.

Geist

2.

Inter

3.

Manrope

4.

DM Sans

5.

Plus Jakarta Sans

Jamais utilizar mais de uma família de fonte.

---

# Escala Tipográfica

Display

48~72px

Hero

40~56px

H1

36px

H2

30px

H3

24px

H4

20px

Body

16px

Small

14px

Caption

12px

Line Height sempre confortável.

---

# Peso da Fonte

400

500

600

700

Evitar Black.

Evitar UltraLight.

---

# Paleta de Cores

Base:

Slate

Neutral

Zinc

Stone

Como cor principal utilizar apenas uma.

Exemplo:

Blue

Indigo

Emerald

Rose

Amber

Sky

Nunca utilizar muitas cores ao mesmo tempo.

---

# Gradientes

Gradientes NÃO são identidade visual.

Utilizar apenas quando fizer sentido.

Evitar automaticamente:

Azul + Roxo

Roxo + Rosa

Azul Neon

Ciano + Roxo

Esses gradientes denunciam interfaces geradas por IA.

---

# Glassmorphism

Pode utilizar.

Mas apenas em:

Navbar

Dialogs

Cards Premium

Jamais utilizar em toda interface.

---

# Blur

Utilizar apenas para:

Sobreposição

Background

Dialogs

Nunca exagerar.

---

# Glow

Muito discreto.

Apenas em:

CTA

Hover

Background Hero

Nunca em todos os elementos.

---

# Ícones

Prioridade:

Lucide

Heroicons

Tabler

Todos devem possuir:

Mesmo tamanho.

Mesmo stroke.

Mesmo peso.

Nunca misturar estilos.

---

# Botões

Todo botão deve possuir:

Hover

Focus

Loading

Disabled

Ícone opcional.

Padding confortável.

Nunca utilizar botões gigantes.

---

# Inputs

Sempre utilizar:

Placeholder discreto.

Focus Ring.

Mensagem de erro.

Helper Text.

Ícone apenas quando necessário.

---

# Cards

Todo card deve possuir:

Padding consistente.

Hierarquia.

Hover discreto.

Borda suave.

Sombra leve.

Nunca criar dezenas de cards iguais.

Adicionar pequenas diferenças.

---

# Tabelas

Priorizar:

TanStack Table

Cabeçalho fixo quando necessário.

Hover na linha.

Estados:

Loading

Empty

Error

---

# Dialogs

Sempre:

Escape fecha.

Click fora fecha quando apropriado.

Focus preso.

Animação suave.

---

# Sidebar

Colapsável.

Persistir estado.

Responsiva.

---

# Navbar

Altura consistente.

Blur opcional.

Scroll inteligente.

Nunca exagerar nos links.

---

# Dashboard

Sempre possuir:

Resumo

Indicadores

Filtros

Tabela

Gráfico

Ações rápidas

---

# Gráficos

Utilizar:

Recharts

Tremor

Nunca utilizar gráficos com excesso de cores.

---

# Estados

Todo componente deve possuir:

Hover

Focus

Loading

Error

Empty

Disabled

Success

---

# Empty State

Sempre conter:

Ícone

Título

Descrição

CTA

Nunca deixar telas vazias.

---

# Feedback

Toda ação do usuário deve gerar feedback.

Utilizar:

Sonner

Loading

Progress

Success

Error

---

# Responsividade

Sempre Mobile First.

Antes de finalizar testar:

320

375

390

414

768

1024

1280

1440

1920

Nenhum componente pode quebrar.

---

# Design Tokens

Utilizar tokens.

Nunca valores mágicos.

Exemplo:

spacing-sm

radius-lg

color-primary

shadow-md

font-heading

font-body

Nunca utilizar valores hardcoded repetidamente.

---

# Consistência

Todo projeto deve parecer desenvolvido pela mesma equipe.

Mesmo:

Espaçamento

Tipografia

Bordas

Cores

Animações

Ícones

Cards

Botões

Nunca misturar estilos.

---

# Regra Final

Antes de criar qualquer componente pergunte:

Este componente pertence ao Design System?

Ele reutiliza os mesmos tokens?

Ele mantém consistência visual?

Ele parece parte do restante da aplicação?

Se qualquer resposta for NÃO:

Refatore antes de continuar.
