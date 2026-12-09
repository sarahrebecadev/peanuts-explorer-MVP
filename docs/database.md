# Modelo de dados

## Tabelas
- `characters`: nome, slug, descrição, personalidade, data de criação e metadados da imagem.
- `appearances`: aparições associadas a um personagem; data pode ser nula até confirmação.
- `curiosities`: curiosidades vinculadas a um personagem.
- `sources`: referências bibliográficas e páginas de pesquisa.
- `character_sources`: relacionamento muitos-para-muitos entre personagens e fontes.

## Relacionamentos
- characters 1:N appearances
- characters 1:N curiosities
- characters N:N sources, por meio de character_sources

## Regras
- Não inserir datas ou fatos sem fonte.
- Data de criação e primeira aparição são conceitos diferentes.
- Imagens precisam de origem, crédito e autorização verificados.
- O banco guarda URL e metadados, não o arquivo binário.
- O esquema inicial é criado por `V1__create_initial_schema.sql`.
