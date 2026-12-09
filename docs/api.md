# API REST — Peanuts Explorer MVP

Prefixo: `/api/v1`. Todos os endpoints abaixo são somente de consulta (GET).

| Método | Caminho | O que faz |
|---|---|---|
| GET | `/characters?page=0&size=12` | Lista personagens com paginação e ordenação pelo nome. |
| GET | `/characters/{slug}` | Retorna os detalhes de um personagem, incluindo aparições, curiosidades e fontes. |
| GET | `/characters/search?name=snoopy` | Pesquisa nomes que contenham o termo informado, sem diferenciar maiúsculas/minúsculas. |

## Exemplos

- `GET http://localhost:8080/api/v1/characters`
- `GET http://localhost:8080/api/v1/characters/snoopy`
- `GET http://localhost:8080/api/v1/characters/search?name=snoo`

A listagem aceita `page` começando em zero e `size` entre 1 e 100. A resposta é JSON. Um slug inexistente retorna HTTP 404; parâmetros inválidos retornam HTTP 400.

A data da primeira aparição só é informada quando existir um registro de aparição marcado como primeira aparição e com data conhecida. Datas desconhecidas permanecem nulas.
