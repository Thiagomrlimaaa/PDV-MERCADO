# SaaS PDV — Plataforma de Gestão Inteligente para Varejo Alimentício

[![Next.js](https://img.shields.io/badge/Next.js-15.0-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.3-blue?logo=react)](https://reactjs.org/)
[![Django](https://img.shields.io/badge/Django-5.0-green?logo=django)](https://www.djangoproject.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-Proprietary-red)](#)

O **SaaS PDV** é uma plataforma completa de gestão comercial e frente de caixa (PDV) de alta performance projetada especificamente para pequenos mercados, hortifrutis, minimercados, sacolões e supermercados.

---

## 🎯 Arquitetura & Stack Tecnológica

O sistema adota a arquitetura de **Monólito Modular Multi-tenant**, garantindo alto isolamento por organização (`organization_id`), operação offline resiliente no PDV e visualização analítica em tempo real para o gestor.

- **Backend**: Python 3.12, Django 5, Django REST Framework (DRF), PostgreSQL, Redis, Celery.
- **Frontend**: Next.js 15 (App Router), React 18, TypeScript, Tailwind CSS, Lucide Icons, Date-fns.
- **Offline-First PDV**: Service Worker, IndexedDB, Fila local assíncrona com idempotência.

---

## 🤝 Desenvolvimento Colaborativo

Este repositório está configurado para desenvolvimento simultâneo entre colaboradores utilizando **Git/GitHub** e **VS Code Live Share**.

### Fluxo Rápido de Onboarding:

1. **Clonar o Repositório**:
   ```bash
   git clone https://github.com/Thiagomrlimaaa/PDV-MERCADO.git
   cd PDV-MERCADO
   ```
2. **Configurar o Backend (Django)**:
   ```bash
   cd backend
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   cp .env.example .env
   python manage.py migrate
   python manage.py runserver 8000
   ```
3. **Configurar o Frontend (Next.js)**:
   ```bash
   cd ../frontend
   npm install
   cp .env.example .env.local
   npm run dev
   ```
4. **Instalar Extensão VS Code Live Share**:
   - Abra o VS Code e instale a extensão [VS Code Live Share](https://marketplace.visualstudio.com/items?itemName=MS-vsliveshare.vsliveshare).
   - Inicie uma sessão de edição simultânea e compartilhe as portas `3000` (Frontend) e `8000` (Backend).
5. **Trabalhar em Branches Dedicadas**:
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/sua-funcionalidade
   ```
6. **Commit e Pull Request**:
   - Faça commits seguindo a convenção `feat:`, `fix:`, `refactor:`, `style:`, `docs:`.
   - Abra um Pull Request direcionado para a branch `develop`.

---

## 📚 Documentação de Desenvolvimento

- 📘 [Guia de Workflow Git & Commits](docs/development/git-workflow.md)
- ⚙️ [Guia de Configuração do Ambiente Local](docs/development/local-development.md)
- 👥 [Guia de Edição Simultânea com Live Share](docs/development/collaboration.md)
- 🔒 [Gerenciamento de Variáveis de Ambiente & Segurança](docs/development/environment.md)

---

## 📄 Licença
Propriedade privada de Thiago M. R. Lima. Todos os direitos reservados.
