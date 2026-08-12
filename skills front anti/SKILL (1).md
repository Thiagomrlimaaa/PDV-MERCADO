---
name: 05-anti-ai
description: "Este documento define como evitar que interfaces tenham aparência de conteúdo genérico ou gerado por IA. Antes de entregar qualquer projeto, execute uma auditoria completa baseada nestas regras."
---

# 05 - Anti-AI Aesthetics Audit

## Instruções
# FILOSOFIA
A IA deve produzir interfaces profissionais, funcionais e autênticas.
Nunca interfaces "bonitas demais de forma genérica", "moderninhas sem contexto" ou que pareçam um template gratuito recém-gerado por prompt.

O objetivo é que o software pareça desenvolvido por um time sênior de Product Design e Frontend Engineering.

---

# AUDITORIA ANTI-AI (CHECKLIST DE ERROS A EVITAR)

## 1. Elimine os "Clichês Visuais de IA"
❌ **Gradientes Roxo-Azul Genéricos:** Evite usar o clássico gradiente violeta/cyan em todos os botões e textos sem um design system claro.
❌ **Glow / Neon Excessivo:** Não coloque efeito de iluminação neon em cards e borders a menos que o nicho exija explicitamente (ex: dapps / gaming).
❌ **Glassmorphism Exagerado:** Desfocagem de fundo (backdrop-blur) com borda branca semi-transparente em excesso cria poluição visual e perde contraste.
❌ **Textos com Efeito Gradiente em Tudo:** Textos H1/H2 com máscara de gradiente dificultam a leitura e parecem gerados por bot.

## 2. Tipografia e Conteúdo Realista
❌ **Lorem Ipsum e Textos Fictícios Genéricos:** Nunca entregue "Lorem ipsum dolor sit amet", "Empower your workflow", "Seamless integration for the future". Use microcopy realista e voltada ao negócio.
❌ **Hierarquia Tipográfica Plana:** Garanta diferenciação clara entre títulos, subtítulos, corpo e labels de apoio com variação adequada de peso e escala.

## 3. Layout e Espaçamento
❌ **Cards Iguais Repetidos Sem Hierarquia:** Evite gerar 4 cards idênticos lado a lado que não dizem nada. Varie o destaque do conteúdo principal.
❌ **Grid Genérico sem Ritmo Visual:** Alterne entre seções densas em dados e seções com mais respiro visual.

## 4. Teste de Autenticidade Pré-Entrega
Faça a seguinte pergunta antes do commit final:
> *"Se este projeto for apresentado a um Lead Product Designer da Vercel ou Stripe, ele parecerá uma aplicação real de produção ou um prompt de IA?"*
