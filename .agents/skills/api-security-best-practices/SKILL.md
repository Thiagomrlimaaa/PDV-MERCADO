---
name: api-security-best-practices
description: Diretrizes de segurança para endpoints de API REST, controle de acesso, sanitização e prevenção contra ataques comuns.
---

# API Security Best Practices — SmartDesk TO

Padrões de segurança para os endpoints da API (`/api/v1/`).

## 1. Controle de Acesso & Permissões
- Validar tokens de autorização em todas as rotas privadas.
- Garantir permissão estrita baseada no perfil (solicitante vs técnico).

## 2. Proteção CSRF & Cabeçalhos de Segurança
- Exigir cabeçalho `X-CSRFToken` em requisições mutáveis (`POST`, `PUT`, `DELETE`).
- Configurar cabeçalhos `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` e `CORS` restrito.

## 3. Sanitização & Validação de Payload
- Validar tipo e extensão de arquivos enviados no formulário e no chat (áudios webm e imagens png/jpeg/webp).
- Limitar o tamanho do corpo da requisição a no máximo 5MB.
