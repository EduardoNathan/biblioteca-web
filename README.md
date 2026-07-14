# biblioteca-web

Projeto de estudos: um sistema de gestão de biblioteca (catálogo, empréstimos, reservas,
multas, autores, categorias e administração) construído com um domínio fictício, mas
replicando de propósito a arquitetura de uma aplicação real de produção (Next.js + MUI +
Redux Toolkit + camada de use-cases + Context API).

O objetivo deste repositório é servir de base para prática de desenvolvimento front-end
nível Júnior → Pleno: corrigir bugs propositalmente plantados no código, implementar
melhorias, refatorações e novas funcionalidades listadas no backlog.

## Estrutura

- `mock-api/` — API fake (json-server) que simula o backend.
- `frontend/` — aplicação Next.js (App Router) que consome a API fake.
- `BACKLOG.md` — lista de tarefas (bugs, melhorias, refatorações e novas funcionalidades)
  para praticar.

## Como rodar

Em um terminal, suba a API fake:

```bash
cd mock-api
npm install
npm start
```

A API sobe em `http://localhost:3333`, com todas as rotas prefixadas em `/api/v1` (ex:
`http://localhost:3333/api/v1/livros`).

Em outro terminal, suba o frontend:

```bash
cd frontend
yarn install
yarn dev
```

A aplicação sobe em `http://localhost:3000`.

## Login de teste

Os membros abaixo já vêm cadastrados nos dados da API fake (`mock-api/db.json`):

| Perfil | E-mail | Senha |
| --- | --- | --- |
| Administrador | `admin@biblioteca.com` | `admin123` |
| Membro comum | `bianca@teste.com` | `123456` |

Outros membros comuns também estão disponíveis em `mock-api/db.json` (todos com a senha
`123456`).

## Backlog

A lista completa de tarefas (bugs para corrigir, melhorias, refatorações e novas
funcionalidades) está em [`BACKLOG.md`](./BACKLOG.md).
