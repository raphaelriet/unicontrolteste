# UniControl — Controle de Estoque

Aplicação web para cadastrar, listar, editar e excluir produtos de um estoque.

https://github.com/user-attachments/assets/e119ddb0-9edb-4345-896a-4cb1b3c68eae

## Tecnologias

| Parte | Tecnologias |
| --- | --- |
| **Backend** | Node.js, TypeScript, Express, Prisma, MySQL |
| **Frontend** | React, styled-components, axios, react-toastify, react-icons |

## Estrutura

```
unicontrolteste/
├── backend/
│   ├── controllers/      # Lógica de cada rota (cadastro, listar, editar, deletar)
│   ├── prisma/
│   │   └── schema.prisma # Modelo do banco (tabela Produtos)
│   ├── db.ts             # Conexão com o Prisma
│   ├── router.ts         # Definição das rotas
│   └── index.ts          # Servidor Express
└── frontend/
    ├── public/
    └── src/
        ├── assets/       # Imagens (logo)
        ├── components/   # Form e Grid
        ├── services/     # api.js — cliente HTTP com o endereço do backend
        ├── styles/       # Estilos globais
        └── App.js
```

## Como rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou mais recente
- MySQL rodando localmente (ou em outro servidor)

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env          # depois edite o DATABASE_URL com seu usuário e senha
npm run prisma:migrate        # cria a tabela Produtos no banco
npm run dev                   # inicia em http://localhost:3000
```

A porta pode ser trocada com a variável de ambiente `PORT`.

### 2. Frontend

Em outro terminal:

```bash
cd frontend
npm install
npm start                     # abre em http://localhost:3001 (ou a próxima porta livre)
```

Se o backend estiver em outro endereço, crie `frontend/.env` a partir do `.env.example` e ajuste `REACT_APP_API_URL`.

## Rotas da API

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/listar` | Lista todos os produtos |
| `POST` | `/cadastro` | Cadastra um produto (`nome`, `quantidade`, `valor`) |
| `PUT` | `/editar/:id` | Edita um produto |
| `DELETE` | `/deletar/:id` | Remove um produto |
