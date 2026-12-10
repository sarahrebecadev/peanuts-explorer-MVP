# Peanuts Explorer MVP

Enciclopédia digital, simples e responsiva, para explorar personagens, histórias e curiosidades do universo Peanuts.

> Projeto em desenvolvimento. Imagens e informações históricas só serão publicadas após verificação das fontes e das permissões de uso.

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
database/   Scripts auxiliares do banco
docs/       Documentação técnica
compose.yaml  MySQL para desenvolvimento local
```

## Requisitos

Git, Node.js LTS, npm, Java 21 e Docker Desktop (opcional, para o MySQL local). O Maven é obtido automaticamente pelo Maven Wrapper.

## Executar localmente

### 1. Banco de dados

Na raiz do repositório, copie `.env.example` para `.env`. Os valores desse arquivo são apenas para desenvolvimento local; se alterar a senha do MySQL, use a mesma senha na configuração do backend.

Inicie o banco:

```bash
docker compose up -d mysql
```

O Compose mantém os dados em um volume chamado `peanuts_mysql_data`.

### 2. Backend

Configure as variáveis descritas em `backend/.env.example` no ambiente de execução. O Spring Boot não carrega automaticamente arquivos `.env`; no Windows PowerShell, por exemplo, defina as variáveis na sessão antes de iniciar a API:

```powershell
$env:SPRING_DATASOURCE_URL="jdbc:mysql://localhost:3306/peanuts_explorer"
$env:SPRING_DATASOURCE_USERNAME="peanuts_app"
$env:SPRING_DATASOURCE_PASSWORD="peanuts_local_password"
$env:APP_CORS_ALLOWED_ORIGINS="http://localhost:5173"
```

Se estiver usando um banco local já configurado com outro usuário ou senha, mantenha os valores que já funcionam no seu computador. Não publique esses valores no Git.

Depois:

```bash
cd backend
.\mvnw.cmd spring-boot:run
```

Por padrão, a API será iniciada em `http://localhost:8080`.

Rotas principais:

- `GET /api/v1/characters` — lista personagens com paginação.
- `GET /api/v1/characters/search?name=snoopy` — pesquisa pelo nome.
- `GET /api/v1/characters/{slug}` — consulta detalhes de um personagem.

Documentação OpenAPI: `http://localhost:8080/swagger-ui.html`.

### 3. Frontend

Crie `frontend/.env` a partir de `frontend/.env.example`. A variável `VITE_API_BASE_URL` deve apontar para a API, normalmente:

```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

Depois:

```bash
cd frontend
npm install
npm run dev
```

Abra `http://localhost:5173`.

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Funcionalidades implementadas

- Página inicial com personagens em destaque carregados pela API.
- Listagem de personagens.
- Pesquisa por nome.
- Página de detalhes por slug.
- Estados de carregamento, erro e resultado vazio.
- Configuração de CORS para permitir a comunicação entre frontend e API.

## Imagens e direitos de uso

Não utilizar imagens geradas por IA como se fossem oficiais. Antes de publicar uma imagem, verificar autorização/licença, registrar a origem e os créditos. O MySQL armazena URL e metadados, não os arquivos binários. Quando não houver imagem cadastrada, a interface apresenta um espaço reservado.

## Segurança

- Não enviar `.env`, senhas, tokens ou URLs de conexão com credenciais ao Git.
- Usar `.env.example` somente com nomes de variáveis e valores ilustrativos.
- Configurar segredos no ambiente local ou no painel seguro da hospedagem.
- Limitar CORS às origens necessárias.
- Não registrar credenciais em logs.
- Usar Flyway para alterações do esquema e Hibernate com `ddl-auto=validate`.

## Testes

Backend: `cd backend` e ` .\mvnw.cmd test`. (No PowerShell, use ` .\mvnw.cmd test`.)

Frontend: `cd frontend && npm run build` para verificar os tipos TypeScript e gerar a versão de produção.

## Status

A integração básica entre frontend, API e MySQL está implementada no repositório. A validação final deve ser executada no ambiente local e na hospedagem, usando as credenciais e URLs configuradas em cada ambiente.
