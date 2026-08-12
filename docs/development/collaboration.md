# Guia de Edição Simultânea com VS Code Live Share

Este documento explica como utilizar a extensão **Live Share** do Visual Studio Code para que dois desenvolvedores trabalhem juntos no mesmo código em tempo real.

---

## 1. O que é o Live Share?

O **VS Code Live Share** permite que você e seu colega editem arquivos simultaneamente, acompanhem cursores, compartilhem o terminal integrado e façam debug conjunto sem precisar sincronizar commits a todo momento.

---

## 2. Instalação

1. Abra o **VS Code**.
2. Vá até a aba de **Extensões** (`Ctrl + Shift + X`).
3. Pesquise por `Live Share` (da Microsoft).
4. Clique em **Instalar**.

---

## 3. Fluxo de Sessão Colaborativa

### Desenvolvedor Host (Quem vai compartilhar a sessão):
1. Abra a pasta do projeto `PDV-MERCADO` no VS Code.
2. Na barra lateral esquerda ou na barra de status inferior, clique no ícone **Live Share**.
3. Clique em **Share (Read/Write)**.
4. O VS Code copiará automaticamente um link seguro de convite (ex: `https://vscode.dev/liveshare/...`).
5. Envie este link diretamente para o seu colega via chat privado (Teams/Discord/WhatsApp).

### Desenvolvedor Convidado (Quem vai entrar na sessão):
1. Abra o VS Code.
2. Clique no ícone do **Live Share** na barra lateral.
3. Clique em **Join**.
4. Cole o link enviado pelo Host e pressione `Enter`.
5. Você se conectará instantaneamente ao projeto do Host com suporte a edição simultânea e visualização de cursores.

---

## 4. Compartilhamento de Servidores Locais

Para testar as alterações no navegador enquanto trabalham juntos no Live Share:

1. No painel do Live Share, vá em **Shared Servers**.
2. Clique em **Share Server**.
3. Insira a porta do Frontend: `3000`.
4. Insira a porta do Backend: `8000`.
5. O convidado poderá acessar `http://localhost:3000` em seu próprio navegador como se o servidor estivesse rodando na máquina dele!

---

## 5. Regras de Segurança do Live Share

- **Nunca compartilhe o link do Live Share em canais públicos ou grupos abertos.**
- **Terminais Compartilhados**: Se for compartilhar o terminal, utilize a permissão de **Somente Leitura (Read-Only)** a menos que seja estritamente necessário dar acesso de escrita.
- **Não versionar credenciais**: Garanta que nenhum arquivo contendo senhas reais ou tokens seja exibido ou criado durante a sessão.
