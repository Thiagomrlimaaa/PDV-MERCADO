---
name: django-testing-quality
description: Padrões de testes automatizados, verificação de qualidade de código e prevenção de regressões no SmartDesk TO.
---

# Garantia de Qualidade & Testes Automatizados — SmartDesk TO

Diretrizes para escrita, execução e validação da suíte de testes antes de enviar atualizações.

## Execução dos Testes
Para rodar a suíte completa de testes locais do aplicativo `chamados`:

```bash
python manage.py test apps.chamados.tests
```

## Cobertura de Testes Obrigatória
1. **Criação de Chamados (`test_criar_chamado`)**:
   - Valida a geração automática do número de protocolo formatado (ex: `PROT. 2026.0001-TI`).
   - Garante que a sala, categoria e solicitante são salvos corretamente.

2. **Endpoints de API (`test_api_*`)**:
   - Valida a contagem de chamados pendentes (`/api/v1/chamados/pendentes-count/`).
   - Valida o envio de mensagens pelo chat.
   - Valida a submissão de avaliações pós-atendimento.

3. **Painel do Técnico (`test_painel_tecnico`)**:
   - Garante acesso autenticado à rota `/painel/`.
   - Impede que usuários não autenticados vejam o painel de gerenciamento.

## Regra de Ouro
**Nunca realizar `git push origin main` sem que todos os testes automatizados passem com 100% de sucesso (OK).**
