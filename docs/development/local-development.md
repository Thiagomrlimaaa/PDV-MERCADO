# Guia de Configuração do Ambiente Local de Desenvolvimento

Este guia orienta qualquer desenvolvedor a clonar, configurar e executar o projeto **SaaS PDV** em sua máquina local.

---

## 1. Pré-requisitos
- **Git** (v2.30+)
- **Python** (v3.12+)
- **Node.js** (v18.0+ ou v20.0+) & **npm**
- **Docker & Docker Compose** (Opcional, mas recomendado para Redis/PostgreSQL local)

---

## 2. Passo a Passo de Instalação

### Passo 1: Clonar o Repositório
```bash
git clone https://github.com/Thiagomrlimaaa/PDV-MERCADO.git
cd PDV-MERCADO
```

### Passo 2: Configurar o Backend (Django + DRF)
```bash
# Entrar na pasta do backend
cd backend

# Criar ambiente virtual Python
python -m venv .venv

# Ativar ambiente virtual (Windows PowerShell)
.\.venv\Scripts\Activate.ps1
# No Linux/Mac:
# source .venv/bin/activate

# Instalar dependências
pip install -r requirements.txt

# Configurar arquivo .env local
cp .env.example .env

# Rodar migrações do banco de dados (SQLite por padrão local ou PostgreSQL)
python manage.py migrate

# (Opcional) Criar superusuário administrativo
python manage.py createsuperuser
```

### Passo 3: Configurar o Frontend (Next.js 15 + React 18 + Tailwind)
```bash
# Entrar na pasta do frontend
cd ../frontend

# Instalar dependências Node
npm install

# Configurar arquivo .env local
cp .env.example .env.local
```

---

## 3. Executando a Aplicação em Desenvolvimento

### Backend (Terminal 1)
```bash
cd backend
.\.venv\Scripts\Activate.ps1
python manage.py runserver 8000
```
API disponível em: `http://localhost:8000/api/v1/`

### Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```
Interface disponível em: `http://localhost:3000`

---

## 4. Executando com Docker Compose (Opcional)
Se preferir rodar PostgreSQL e Redis containerizados:
```bash
docker compose up -d
```

---

## 5. Testes Automatizados & Qualidade de Código

### Testes do Backend (Pytest)
```bash
cd backend
pytest
```

### Checagem de Tipos do Frontend (TypeScript)
```bash
cd frontend
npm run type-check
```
