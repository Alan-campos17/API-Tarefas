# API de Tarefas

API REST com Node.js, TypeScript, Express e MySQL.

## Como rodar
Requisitos: Node.js 22+ e Docker.

    docker compose up -d
    cp .env.example .env
    npm install
    npm run dev

Testes: `npm test` (não precisam do banco).

## Rotas
| Método | Rota | Descrição |
|---|---|---|
| GET | /tasks?status=done | Lista (filtro opcional) |
| GET | /tasks/:id | Busca uma |
| POST | /tasks | Cria: `{ "title": "...", "description": "..." }` |
| PATCH | /tasks/:id | Atualiza campos |
| DELETE | /tasks/:id | Remove |

Status: `pending`, `doing`, `done`.

## Decisões técnicas
- Validação com Zod, que também gera os tipos.
- Consultas parametrizadas contra SQL injection.
- Repositório separado das rotas, para testar sem banco.

## Próximos passos
Autenticação, paginação e testes de integração com MySQL.
