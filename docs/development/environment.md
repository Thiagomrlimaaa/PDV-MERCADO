# Gerenciamento de Variáveis de Ambiente & Segurança de Dados

Este guia descreve as boas práticas para o gerenciamento de variáveis de ambiente, proteção de secrets e migrações no projeto **SaaS PDV**.

---

## 1. Princípio Fundamental de Segurança

> **NUNCA versionar senhas, tokens de API, chaves privadas ou credenciais reais no repositório Git.**

Todos os arquivos de ambiente reais (`.env`, `.env.local`, `.env.production`) estão incluídos no `.gitignore` e não serão enviados para o GitHub.

---

## 2. Variáveis de Ambiente por Camada

### 2.1 Backend (`backend/.env`)
| Variável | Descrição | Exemplo Local |
|---|---|---|
| `DEBUG` | Modo de depuração do Django | `True` |
| `SECRET_KEY` | Chave secreta de criptografia do Django | `django-insecure-local-dev-key` |
| `ALLOWED_HOSTS` | Hosts permitidos para requisições | `localhost,127.0.0.1` |
| `DB_NAME` | Nome do banco de dados PostgreSQL | `pdv_db` |
| `DB_USER` | Usuário do banco de dados | `pdv_user` |
| `DB_PASSWORD` | Senha do banco de dados | `pdv_password` |
| `DB_HOST` | Host do banco de dados | `localhost` |
| `DB_PORT` | Porta do banco de dados | `5432` |
| `REDIS_URL` | URL de conexão com Redis | `redis://localhost:6379/0` |

### 2.2 Frontend (`frontend/.env.local`)
| Variável | Descrição | Exemplo Local |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | URL base dos endpoints Django DRF | `http://localhost:8000/api/v1` |
| `NEXT_PUBLIC_APP_NAME` | Nome do produto exibido no app | `SaaS PDV` |

---

## 3. Dados de Teste (Fixtures / Seeds)

Para popular o banco local de cada desenvolvedor com dados fictícios de teste:

```bash
cd backend
python manage.py loaddata seed_data.json
```

> **Aviso Importante**: Nunca utilize dados reais de clientes, CPFs, cartões ou balanços fiscais em arquivos de fixture/seed. Use somente dados fictícios de teste.
