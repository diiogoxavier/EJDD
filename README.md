# 🏢 Gestão de Aluguéis — EJDD & Edevaldo

Sistema de gestão e conciliação de contratos de aluguel.

---

## 🚀 COMO PUBLICAR ONLINE (passo a passo)

### PASSO 1 — Criar conta no GitHub
1. Acesse **github.com** e clique em "Sign up"
2. Crie sua conta (gratuita)

### PASSO 2 — Fazer upload do projeto
1. Após criar a conta, clique em **"New repository"** (botão verde)
2. Nome do repositório: `alugueis-ejdd`
3. Marque como **Private** (privado)
4. Clique em **"Create repository"**
5. Na próxima tela, clique em **"uploading an existing file"**
6. Arraste TODOS os arquivos desta pasta para a área indicada
7. Clique em **"Commit changes"**

### PASSO 3 — Criar conta no Vercel
1. Acesse **vercel.com** e clique em "Sign Up"
2. Escolha **"Continue with GitHub"** (usa a mesma conta do passo 1)
3. Autorize o acesso

### PASSO 4 — Publicar o site
1. No Vercel, clique em **"Add New Project"**
2. Selecione o repositório **alugueis-ejdd**
3. Clique em **"Deploy"**
4. Aguarde ~1 minuto
5. ✅ **Pronto!** O Vercel vai te dar um link como: `https://alugueis-ejdd.vercel.app`

---

## 🔐 ACESSOS DO SISTEMA

| Usuário | Senha        |
|---------|-------------|
| diogo   | ejdd2024    |
| admin   | alugueis2024 |

Para **alterar as senhas**, abra o arquivo `src/main.jsx` e edite o array `USUARIOS`.

---

## 💻 RODAR LOCALMENTE (opcional)

Se quiser testar no seu computador antes de publicar:

```bash
# Instalar dependências
npm install

# Iniciar servidor local
npm run dev
```

Acesse: http://localhost:5173

---

## 📱 COMPATÍVEL COM

- ✅ Computador (Windows, Mac, Linux)
- ✅ Celular (Android e iPhone)
- ✅ Tablet
- ✅ Qualquer navegador moderno

---

## 🛠️ FUNCIONALIDADES

- **Dashboard** — visão geral, KPIs, gráficos
- **Conciliação Mensal** — marcar pagamentos recebidos, registrar data e observação
- **Contratos** — lista completa, cadastro de novos contratos, encerramento
- **Relatório PDF** — relatório mensal separado por EJDD e Edevaldo, pronto para imprimir

---

Desenvolvido com React + Vite + Recharts
