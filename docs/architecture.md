# Arquitetura

## Visão geral
O Peanuts Explorer utiliza frontend separado, API REST e banco relacional. O backend será um monólito organizado em camadas, adequado ao MVP.

## Frontend
React + TypeScript + Vite. Responsável por navegação, apresentação, pesquisa e acessibilidade. Comunica-se com o backend por HTTP/JSON.

## Backend
Java 21 + Spring Boot:
- `controller`: endpoints HTTP.
- `service`: regras de negócio.
- `repository`: persistência com Spring Data JPA.
- `model`: entidades.
- `dto`: objetos de entrada e saída.
- `mapper`: conversão entre entidades e DTOs.
- `config`: configurações, incluindo CORS.
- `exception`: tratamento padronizado de erros.

## Banco de dados
MySQL 8.4 no ambiente local via Docker Compose. Flyway controla a evolução do esquema. Hibernate utiliza `ddl-auto=validate`.

## Fluxo
Frontend -> Controller -> Service -> Repository -> MySQL -> DTO -> Frontend.

## Decisões do MVP
- Sem microsserviços, autenticação ou painel administrativo.
- Imagens referenciadas por URL e metadados, não armazenadas como BLOB.
- Conteúdo histórico acompanhado de fontes verificáveis.
- Datas desconhecidas permanecem nulas até validação.
