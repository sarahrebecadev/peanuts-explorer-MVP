# Peanuts Explorer MVP

Enciclopédia digital, simples e responsiva, para explorar personagens, histórias e curiosidades do universo Peanuts.

> Projeto em fase inicial. Imagens e informações históricas só serão publicadas após verificação das fontes e das permissões de uso.

## Objetivo do MVP

- Apresentar Snoopy, Woodstock e Charlie Brown.
- Pesquisar personagens pelo nome.
- Exibir descrição, personalidade, datas, aparições, curiosidades e fontes disponíveis.
- Consumir os dados por uma API REST.
- Manter frontend, backend e banco organizados separadamente.

Não fazem parte do MVP: autenticação, cadastro público de conteúdo ou painel administrativo.

## Tecnologias

- Frontend: React, TypeScript e Vite.
- Backend: Java 21 e Spring Boot.
- Persistência: Spring Data JPA e MySQL 8.4.
- Migrações: Flyway.
- API: REST, JSON e OpenAPI.
- Ambiente local: Docker Compose.

## Estrutura

```text
frontend/   Aplicação React
backend/    API Java/Spring Boot
docs/       Documentação técnica
compose.yaml  MySQL para desenvolvimento local
```

## Requisitos

Git, Node.js LTS, npm, Java 21, Maven e Docker Desktop (opcional, para o MySQL local).

## Executar localmente

### Banco de dados

Na raiz:

```bash
docker compose up -d mysql
```

O Compose usa credenciais padrão apenas para desenvolvimento local. Personalize-as com variáveis de ambiente quando necessário. Nunca use credenciais reais no Git.

### Backend

Configure as variáveis descritas em `backend/.env.example` no ambiente de execução:

- `SPRING_DATASOURCE_URL`
- `SPRING_DATASOURCE_USERNAME`
- `SPRING_DATASOURCE_PASSWORD`
- `SERVER_PORT`
- `APP_CORS_ALLOWED_ORIGINS`

Depois:

```bash
cd backend
mvn spring-boot:run
```

Por padrão, a API será iniciada em `http://localhost:8080`.

### Frontend

Crie `frontend/.env` a partir de `frontend/.env.example` e ajuste a URL da API.

```bash
cd frontend
npm install
npm run dev
```

## Fluxo de pesquisa

1. A pessoa pesquisa um personagem na interface.
2. O frontend envia uma requisição HTTP para a API.
3. O controller encaminha a solicitação ao service.
4. O service consulta os repositories.
5. O Spring Data JPA acessa o MySQL.
6. A API retorna JSON e o frontend apresenta os resultados.

## Etapas de desenvolvimento

1. Planejamento e arquitetura.
2. Estrutura inicial do repositório.
3. Modelagem e migrações do banco.
4. Implementação e testes da API.
5. Construção das páginas do frontend.
6. Integração e testes.
7. Documentação final e publicação.

Cada etapa será validada antes de avançar.

## Imagens e direitos de uso

Não utilizar imagens geradas por IA como se fossem oficiais. Antes de publicar uma imagem, verificar autorização/licença, registrar a origem e os créditos. O MySQL armazena URL e metadados, não os arquivos binários.

## Segurança

- Não enviar `.env`, senhas, tokens ou URLs de conexão com credenciais ao Git.
- Usar `.env.example` somente com nomes de variáveis e valores ilustrativos.
- Configurar segredos no ambiente local ou no painel seguro da hospedagem.
- Limitar CORS às origens necessárias.
- Não registrar credenciais em logs.
- Usar Flyway para alterações do esquema e Hibernate com `ddl-auto=validate`.

## Testes

- Frontend: a configuração de testes será adicionada junto da primeira suíte.
- Backend: `mvn test`.

## Status

Estrutura inicial em construção. Funcionalidades, dados reais, imagens autorizadas e testes serão implementados e validados nas próximas etapas.
