# API REST

Prefixo planejado: `/api/v1`.

| Método | Caminho | Objetivo |
|---|---|---|
| GET | `/characters` | Listar personagens com paginação |
| GET | `/characters/{slug}` | Consultar detalhes de um personagem |
| GET | `/characters/search?name=snoopy` | Pesquisar por nome |

O endpoint de detalhes poderá retornar aparições, curiosidades e fontes relacionadas para reduzir chamadas do frontend.

As respostas serão JSON. Os endpoints serão públicos e somente de leitura no MVP. Os contratos completos e o formato padronizado de erros serão documentados junto da implementação dos controllers.
