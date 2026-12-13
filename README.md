# Peanuts Explorer MVP

Enciclopédia digital, simples e responsiva, para explorar personagens, histórias e curiosidades do universo Peanuts.

> Projeto em desenvolvimento. Imagens e informações históricas só serão publicadas após verificação das fontes e das permissões de uso.

## Sobre o projeto

O Peanuts Explorer é uma aplicação web desenvolvida para reunir informações sobre personagens do universo Peanuts em um só lugar. O MVP permite visualizar personagens, pesquisar pelo nome e consultar páginas individuais com descrições, personalidade, datas, aparições, curiosidades e fontes disponíveis.

A aplicação foi organizada em três partes principais: frontend, backend e banco de dados.

## Funcionalidades do MVP

- Página inicial com personagens em destaque.
- Listagem de personagens.
- Pesquisa de personagens pelo nome.
- Página individual com informações detalhadas.
- Exibição de aparições, curiosidades e fontes cadastradas.
- Carregamento dos dados por meio de uma API REST.
- Estados de carregamento, erro e resultado vazio.
- Paginação na listagem de personagens.

Não fazem parte do MVP: autenticação, cadastro público de conteúdo ou painel administrativo.

## Tecnologias utilizadas

### Frontend — interface do site

| Tecnologia | Utilização |
|---|---|
| React 19 | Construção da interface em componentes. |
| TypeScript 5 | Tipagem estática e organização do código. |
| Vite 7 | Ferramenta de desenvolvimento e build do frontend. |
| React Router 7 | Navegação entre as páginas da aplicação. |
| HTML5 | Estrutura das páginas. |
| CSS3 | Estilização, layout e responsividade. |
| Fetch API | Comunicação com o backend por requisições HTTP. |

### Backend — servidor e regras da aplicação

| Tecnologia | Utilização |
|---|---|
| Java 21 | Linguagem utilizada no backend. |
| Spring Boot 3.5 | Estrutura e execução da aplicação backend. |
| Spring Web | Criação dos endpoints REST. |
| Spring Data JPA | Persistência e consulta dos dados. |
| Hibernate | Mapeamento entre entidades Java e tabelas do banco. |
| Bean Validation | Validação de parâmetros e dados. |
| Maven / Maven Wrapper | Gerenciamento de dependências e execução do projeto. |
| Springdoc OpenAPI | Documentação da API e interface Swagger UI. |

### Banco de dados e infraestrutura

| Tecnologia | Utilização |
|---|---|
| MySQL 8.4 | Armazenamento dos personagens e informações relacionadas. |
| Flyway | Controle versionado das alterações do banco por migrations. |
| Docker | Execução do banco em ambiente local isolado. |
| Docker Compose | Configuração e inicialização dos serviços locais. |

### Testes e documentação

- JUnit 5: execução de testes automatizados no backend.
- Mockito: simulação de dependências durante os testes.
- MockMvc: testes dos endpoints HTTP do backend.
- OpenAPI / Swagger UI: consulta e exploração dos endpoints.
- Git e GitHub: versionamento e colaboração no código.

## Arquitetura e estrutura do projeto

O frontend consome a API REST do backend. O backend processa as requisições, consulta os dados no MySQL por meio do Spring Data JPA e devolve as respostas em JSON.

```text
peanuts-explorer-MVP/
├── frontend/                 # Site em React e TypeScript
│   ├── public/
│   │   └── images/           # Imagens utilizadas pela interface
│   └── src/
│       ├── services/         # Comunicação com a API
│       ├── styles/           # Estilos CSS
│       ├── App.tsx           # Páginas e rotas
│       └── main.tsx          # Inicialização do frontend
├── backend/                  # API em Java e Spring Boot
│   └── src/
│       ├── main/
│       │   ├── java/         # Controllers, services, entities e repositories
│       │   └── resources/
│       │       └── db/
│       │           └── migration/ # Migrations Flyway
│       └── test/             # Testes automatizados
├── database/                 # Scripts auxiliares do banco
├── docs/                     # Documentação técnica
├── compose.yaml              # Configuração do MySQL no Docker
└── README.md
```

## Requisitos para executar localmente

- Git.
- Node.js LTS e npm.
- Java 21.
- Docker Desktop (para executar o MySQL pelo Docker Compose).

O Maven é obtido automaticamente pelo Maven Wrapper incluído no projeto.

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/sarahrebecadev/peanuts-explorer-MVP.git
cd peanuts-explorer-MVP
```

### 2. Configurar e iniciar o banco de dados

Na raiz do repositório, copie o arquivo `.env.example` para `.env`. Os valores são ilustrativos e destinados somente ao desenvolvimento local.

Inicie o MySQL:

```bash
docker compose up -d mysql
```

O Compose mantém os dados em um volume chamado `peanuts_mysql_data`.

### 3. Configurar e iniciar o backend

Configure as variáveis descritas em `backend/.env.example` no ambiente de execução. O Spring Boot não carrega automaticamente arquivos `.env`; no Windows PowerShell, por exemplo, defina as variáveis na sessão:

```powershell
$env:SPRING_DATASOURCE_URL="jdbc:mysql://localhost:3306/peanuts_explorer"
$env:SPRING_DATASOURCE_USERNAME="peanuts_app"
$env:SPRING_DATASOURCE_PASSWORD="peanuts_local_password"
$env:APP_CORS_ALLOWED_ORIGINS="http://localhost:5173"
```

Se estiver usando um banco local já configurado com outro usuário ou senha, mantenha os valores que funcionam no seu computador. Não publique credenciais no Git.

Inicie o backend:

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

Por padrão, a API será iniciada em `http://localhost:8080`.

### 4. Configurar e iniciar o frontend

Em outro terminal, crie `frontend/.env` a partir de `frontend/.env.example`. Configure a URL da API:

```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

Instale as dependências e inicie o site:

```bash
cd frontend
npm install
npm run dev
```

Acesse o site em: http://localhost:5173

## Endpoints principais da API

Prefixo: `/api/v1`.

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/characters` | Lista personagens com paginação. |
| GET | `/characters/search?name=snoopy` | Pesquisa personagens pelo nome. |
| GET | `/characters/{slug}` | Retorna os detalhes de um personagem. |

A documentação interativa da API está disponível, por padrão, em:

http://localhost:8080/swagger-ui.html

## Testes e build

### Backend

No Windows PowerShell:

```powershell
cd backend
.\mvnw.cmd test
```

### Frontend

```bash
cd frontend
npm run build
```

Para visualizar localmente a versão de produção gerada:

```bash
npm run preview
```

## Imagens e direitos de uso

Adicionar somente imagens cuja origem, licença ou autorização de uso tenham sido verificadas. Registrar a origem e os créditos correspondentes antes da publicação.

Não utilizar imagens geradas por IA como se fossem imagens oficiais de Peanuts. O MySQL armazena URLs e metadados das imagens, não os arquivos binários. Quando não houver imagem cadastrada, a interface apresenta um espaço reservado.

## Segurança

- Não enviar arquivos `.env`, senhas, tokens ou URLs de conexão com credenciais ao Git.
- Utilizar arquivos `.env.example` apenas com nomes de variáveis e valores ilustrativos.
- Configurar segredos no ambiente local ou no painel seguro da hospedagem.
- Limitar CORS às origens necessárias.
- Não registrar credenciais em logs.
- Utilizar Flyway para versionar alterações no esquema do banco.

## Status do projeto

O MVP possui a estrutura principal de frontend, backend e banco de dados, além de funcionalidades de listagem, pesquisa e consulta de personagens. O projeto continua em desenvolvimento; a validação final deve ser realizada no ambiente local e, futuramente, na hospedagem.

---

Desenvolvido como projeto de estudo e desenvolvimento web.
