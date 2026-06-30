# Gerenciador de Tarefas

Aplicação Web simples para gerenciar tarefas com API REST em Node.js + TypeScript e interface em React + TypeScript.

## Estrutura

- `backend`: API Express com armazenamento em memória.
- `frontend`: aplicação React criada com Vite.

## Requisitos

- Node.js 20 ou superior.
- npm 10 ou superior.

## Como executar

Instale as dependencias:

```bash
npm install
```

Inicie backend e frontend juntos:

```bash
npm run dev
```

URLs padrao:

- API: `http://localhost:4005 e http://localhost:4005/api`
- Frontend: `http://localhost:7152`

O frontend usa o proxy do Vite em desenvolvimento. Se preferir chamar a API diretamente, copie `frontend/.env.example` para `frontend/.env` e ajuste `VITE_API_URL`.

## Endpoints da API

- `GET /api`: lista todas as tarefas.
- `POST /api`: cria uma tarefa. Corpo: `{ "titulo": "Estudar TypeScript" }`.
- `PATCH /api/:id`: atualiza o status. Corpo: `{ "concluida": true }`.
- `DELETE /api/:id`: remove uma tarefa.

## Scripts uteis

```bash
npm run typecheck
npm run build
```

Como as tarefas ficam em memória, os dados são reiniciados sempre que o servidor backend é encerrado.
