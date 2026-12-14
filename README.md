# 🥜 Peanuts Explorer MVP

**Uma enciclopédia digital, simples e responsiva, para explorar personagens, histórias e curiosidades do universo Peanuts.**

> **Status:** MVP em desenvolvimento. A aplicação pode ser executada localmente com frontend, backend e banco de dados integrados. Imagens e informações históricas devem ser publicadas somente após verificação das fontes e das permissões de uso.

## 📌 Sobre o projeto

O **Peanuts Explorer** é uma aplicação web que reúne informações sobre personagens do universo Peanuts em um só lugar. O MVP permite visualizar personagens, pesquisar pelo nome e consultar páginas individuais com descrições, personalidade, datas, aparições, curiosidades e fontes disponíveis.

O projeto foi desenvolvido com separação entre interface, lógica de aplicação e persistência de dados. Essa organização facilita a manutenção e permite que o frontend consuma os recursos disponibilizados pelo backend por meio de uma API REST.

## ✨ Funcionalidades implementadas

- Página inicial com personagens em destaque.
- Listagem de personagens com paginação.
- Pesquisa de personagens pelo nome.
- Página individual com informações detalhadas.
- Exibição de personalidade, datas, aparições, curiosidades e fontes cadastradas.
- Consumo de dados por meio de uma API REST.
- Estados de carregamento, erro e resultado vazio.
- Navegação entre início, listagem, detalhes e página sobre.
- Exibição de imagens com texto alternativo.
- Tentativa automática de uma imagem local quando a imagem cadastrada na API não carrega.
- Espaço reservado acessível quando nenhuma imagem está disponível.

**Não fazem parte do MVP atual:** autenticação, cadastro público de conteúdo ou painel administrativo.

## 🛠️ Tecnologias utilizadas

### Frontend

| Tecnologia | Utilização |
|---|---|
| React 19 | Construção da interface em componentes. |
| TypeScript 5 | Tipagem estática e organização do código. |
| Vite 7 | Servidor de desenvolvimento e build do frontend. |
| React Router 7 | Navegação entre as páginas. |
| HTML5 e CSS3 | Estrutura, estilização e responsividade. |
| Fetch API | Comunicação HTTP com o backend. |

### Backend

| Tecnologia | Utilização |
|---|---|
| Java 21 | Versão-alvo configurada no projeto. |
| Spring Boot 3.5.7 | Estrutura e execução da aplicação. |
| Spring Web | Criação dos endpoints REST. |
| Spring Data JPA | Persistência e consulta dos dados. |
| Hibernate | Mapeamento objeto-relacional. |
| Bean Validation | Validação de parâmetros e dados. |
| Maven Wrapper | Gerenciamento de dependências e execução. |
| Springdoc OpenAPI | Documentação da API e Swagger UI. |

### Banco de dados e infraestrutura

| Tecnologia | Utilização |
|---|---|
| MySQL 8.4 | Armazenamento dos dados. |
| Flyway | Controle versionado das alterações do esquema. |
| Docker | Execução do banco em ambiente local. |
| Docker Compose | Configuração e inicialização do MySQL. |

### Versionamento e automação

- **Git e GitHub:** versionamento e hospedagem do código.
- **GitHub Actions:** workflow de integração contínua para instalar as dependências do frontend e executar o build.

## 🏛️ Arquitetura do sistema

O Peanuts Explorer segue o modelo **cliente-servidor**, com responsabilidades separadas entre frontend, backend e banco de dados. O frontend não acessa o MySQL diretamente: toda comunicação com os dados ocorre por meio da API REST.

### Visão geral

| Camada | Tecnologia | Responsabilidade |
|---|---|---|
| Apresentação | React + TypeScript + Vite | Renderizar páginas, receber interações e apresentar os dados. |
| Comunicação | HTTP + JSON | Transportar requisições e respostas entre frontend e backend. |
| Aplicação | Java + Spring Boot | Receber requisições, executar operações e organizar respostas. |
| Persistência | Spring Data JPA + Hibernate | Consultar e mapear os dados entre objetos Java e banco relacional. |
| Banco de dados | MySQL | Armazenar os registros de forma persistente. |

### Diagrama da arquitetura

```mermaid
flowchart TD
    U[Usuário / Navegador]
    F[Frontend - React, TypeScript e Vite]
    API[API REST - Spring Boot]
    C[CharacterController]
    S[CharacterService]
    R[CharacterRepository]
    ORM[Spring Data JPA / Hibernate]
    DB[(MySQL 8.4)]

    U --> F
    F <-->|HTTP / JSON| API
    API --> C
    C --> S
    S --> R
    R --> ORM
    ORM <--> DB
```

O diagrama representa o caminho principal de consulta. No backend, o controller recebe a requisição HTTP, o service coordena a operação e o repository acessa os dados. O resultado é convertido em uma resposta e devolvido ao frontend em JSON.

### Fluxo de uma consulta

1. O usuário acessa uma página ou realiza uma pesquisa na interface.
2. O frontend chama uma função do serviço `characterService.ts`.
3. O serviço envia uma requisição HTTP para o endpoint correspondente.
4. O `CharacterController` recebe a requisição e encaminha a operação ao `CharacterService`.
5. O service utiliza o `CharacterRepository` para consultar os registros.
6. Spring Data JPA e Hibernate fazem a integração com o MySQL.
7. O backend retorna os dados por meio dos DTOs de resposta.
8. O frontend interpreta o JSON e atualiza a interface.

### Organização das responsabilidades no backend

- **Controller:** define os endpoints HTTP, recebe parâmetros e encaminha as operações.
- **Service:** concentra as operações e regras de consulta dos personagens.
- **Repository:** abstrai o acesso aos dados persistidos.
- **Entity:** representa os objetos mapeados para o banco de dados.
- **DTO:** define os dados enviados nas respostas da API.
- **Common:** reúne componentes compartilhados, como o tratamento global de exceções.

O Flyway atua na evolução do esquema do banco por meio de scripts SQL versionados. Ele não substitui o JPA/Hibernate: cada ferramenta possui uma responsabilidade diferente.

## 🔌 API REST

A API REST é a camada de comunicação entre o frontend e o backend. Ela disponibiliza operações HTTP para consultar a coleção de personagens e seus detalhes. As respostas são fornecidas em JSON.

**Endereço-base local:** `http://localhost:8080/api/v1`

### Endpoints disponíveis

| Método | Endpoint | Parâmetros | Descrição |
|---|---|---|---|
| GET | `/characters` | `page`, `size` | Lista personagens com paginação. |
| GET | `/characters/search` | `name` | Pesquisa personagens pelo nome. |
| GET | `/characters/{slug}` | `slug` no caminho | Consulta os detalhes de um personagem. |

### Exemplos de requisição

**Listar personagens:**

```http
GET http://localhost:8080/api/v1/characters?page=0&size=12
Accept: application/json
```

**Pesquisar por nome:**

```http
GET http://localhost:8080/api/v1/characters/search?name=snoopy
Accept: application/json
```

**Consultar um personagem pelo slug:**

```http
GET http://localhost:8080/api/v1/characters/snoopy
Accept: application/json
```

### Paginação

O endpoint de listagem utiliza os parâmetros:

- `page`: índice da página, iniciado em zero. Valor padrão: `0`.
- `size`: quantidade de registros por página. Valor padrão: `12`; o backend aceita valores de 1 a 100.

A listagem é ordenada pelo nome do personagem em ordem crescente.

### Formato das respostas

A listagem retorna uma estrutura paginada do Spring Data, com informações como conteúdo, total de registros, total de páginas, número da página e tamanho solicitado. Os endpoints de pesquisa e detalhes retornam os respectivos DTOs de resumo e detalhe.

### Swagger / OpenAPI

A documentação interativa pode ser acessada com o backend em execução:

- Swagger UI: http://localhost:8080/swagger-ui.html
- OpenAPI JSON: http://localhost:8080/api-docs

O Swagger permite visualizar os contratos documentados e experimentar as operações disponíveis.

## 📁 Estrutura do projeto

A estrutura abaixo destaca os diretórios e arquivos principais presentes no repositório:

```text
peanuts-explorer-MVP/
├── .github/
│   └── workflows/
│       └── frontend-build.yml
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/br/com/peanutsexplorer/
│   │   │   │   ├── PeanutsExplorerApplication.java
│   │   │   │   ├── character/
│   │   │   │   │   ├── controller/
│   │   │   │   │   ├── dto/
│   │   │   │   │   ├── entity/
│   │   │   │   │   ├── repository/
│   │   │   │   │   └── service/
│   │   │   │   └── common/
│   │   │   └── resources/
│   │   │       ├── db/migration/
│   │   │       └── application.properties
│   │   └── test/
│   ├── mvnw
│   ├── mvnw.cmd
│   └── pom.xml
├── frontend/
│   ├── public/
│   │   └── images/characters/
│   ├── src/
│   │   ├── services/
│   │   │   └── characterService.ts
│   │   ├── styles/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── vite-env.d.ts
│   ├── .env.example
│   ├── package.json
│   └── vite.config.ts
├── database/
├── docs/
├── .env.example
├── compose.yaml
├── pom.xml
└── README.md
```

### Principais diretórios

| Diretório / Arquivo | Responsabilidade |
|---|---|
| `backend/.../character/controller` | Endpoints HTTP relacionados aos personagens. |
| `backend/.../character/service` | Operações e regras de consulta dos personagens. |
| `backend/.../character/repository` | Acesso aos dados por meio do Spring Data JPA. |
| `backend/.../character/entity` | Entidades persistidas no banco. |
| `backend/.../character/dto` | Objetos usados para estruturar as respostas da API. |
| `backend/.../common` | Tratamento compartilhado de exceções da API. |
| `backend/src/main/resources/db/migration` | Scripts SQL versionados pelo Flyway. |
| `frontend/src/services` | Comunicação do frontend com a API. |
| `frontend/src/styles` | Estilos visuais da aplicação. |
| `frontend/public/images/characters` | Imagens locais usadas como alternativa. |
| `.github/workflows` | Configurações de automação do GitHub Actions. |

## 🖼️ Imagens dos personagens

As imagens locais utilizadas como alternativa ficam em:

```text
frontend/public/images/characters/
```

O nome de cada arquivo deve corresponder ao `slug` do personagem retornado pela API, com a extensão `.webp`. Exemplo:

```text
frontend/public/images/characters/snoopy.webp
```

No navegador, esse arquivo é disponibilizado pelo Vite em:

```text
/images/characters/snoopy.webp
```

O serviço do frontend mantém URLs externas e normaliza caminhos locais. O componente de imagem tenta primeiro o endereço cadastrado na API e, se necessário, tenta o arquivo local correspondente ao slug. Se as duas tentativas falharem, apresenta um espaço reservado.

Imagens atualmente incluídas no repositório:

- charlie-brown.webp
- franklin.webp
- linus-van-pelt.webp
- lucy-van-pelt.webp
- marcie.webp
- peppermint-patty.webp
- sally-brown.webp
- schroeder.webp
- snoopy.webp
- woodstock.webp

> **Direitos de uso:** antes de publicar imagens, confirme a origem, a licença ou a autorização de uso e registre os créditos necessários. A presença de um arquivo no repositório não significa que ele esteja liberado para qualquer finalidade.

## 🚀 Como executar localmente

### Pré-requisitos

- Git.
- Node.js e npm.
- Java 21 ou compatível com a versão-alvo do projeto.
- Docker Desktop em execução.

O Maven é obtido pelo Maven Wrapper incluído no projeto.

### 1. Clonar o repositório

```powershell
git clone https://github.com/sarahrebecadev/peanuts-explorer-MVP.git
cd peanuts-explorer-MVP
```

Se o projeto já estiver baixado, abra o PowerShell na pasta principal do repositório.

### 2. Configurar as variáveis do banco

O arquivo raiz `.env.example` contém valores ilustrativos para o Docker Compose. Se necessário, crie uma cópia chamada `.env` na raiz e ajuste os valores para seu ambiente local. Não publique credenciais reais.

### 3. Iniciar o banco de dados

Na pasta principal do projeto:

```powershell
docker compose up -d mysql
```

O comando inicia o serviço MySQL definido em `compose.yaml`. O volume Docker `peanuts_mysql_data` mantém os dados entre reinicializações do container.

### 4. Iniciar o backend

Abra uma segunda janela do PowerShell, entre na pasta principal do projeto e execute:

```powershell
cd .\backend
.\mvnw.cmd spring-boot:run
```

Quando aparecer uma mensagem semelhante a `Started PeanutsExplorerApplication`, o backend estará em execução.

- API: http://localhost:8080
- Swagger UI: http://localhost:8080/swagger-ui.html

Mantenha essa janela aberta enquanto utilizar o site.

### 5. Configurar e iniciar o frontend

O arquivo `frontend/.env.example` contém a variável `VITE_API_BASE_URL`. Para personalizar o endereço da API, crie `frontend/.env` com o valor apropriado. No ambiente local padrão:

```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

Abra uma terceira janela do PowerShell e execute:

```powershell
cd .\frontend
npm install
npm run dev
```

Acesse o endereço apresentado pelo Vite, normalmente:

http://localhost:5173

Mantenha essa janela aberta enquanto utilizar o site.

### Resumo dos terminais

| Janela | Diretório | Comando |
|---|---|---|
| Banco de dados | Raiz do projeto | `docker compose up -d mysql` |
| Backend | `backend/` | `./mvnw.cmd spring-boot:run` |
| Frontend | `frontend/` | `npm run dev` |

Para encerrar, use `Ctrl + C` nos terminais do frontend e backend. Para parar o banco, execute na raiz:

```powershell
docker compose stop mysql
```

## ⚙️ Configuração do ambiente

- `.env.example` na raiz: variáveis usadas pelo Docker Compose para o MySQL.
- `frontend/.env.example`: endereço-base da API consumida pelo frontend.
- `backend/src/main/resources/application.properties`: configurações do Spring Boot, conexão JDBC, Flyway, CORS e documentação OpenAPI.

O Spring Boot utiliza variáveis de ambiente para a conexão com o banco, como `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME` e `SPRING_DATASOURCE_PASSWORD`. Um arquivo `.env` não é carregado automaticamente pelo Spring Boot: as variáveis precisam estar disponíveis no ambiente em que o backend é iniciado.

Nunca publique senhas, tokens ou arquivos `.env` com credenciais no GitHub.

## 🗄️ Banco de dados e migrações

O projeto utiliza MySQL 8.4 para armazenar os dados. O Flyway controla a evolução do esquema por scripts SQL versionados no diretório:

```text
backend/src/main/resources/db/migration/
```

Migrações presentes no repositório:

- `V1__create_initial_schema.sql`: criação do esquema inicial.
- `V2__add_seven_main_characters.sql`: inclusão de dados para os personagens principais.

O Hibernate está configurado com `ddl-auto=validate`, ou seja, valida o mapeamento das entidades em relação ao esquema existente, sem substituir o controle de estrutura realizado pelo Flyway.

## 🧪 Testes, build e automação

### Backend

Para executar os testes automatizados no Windows PowerShell:

```powershell
cd .\backend
.\mvnw.cmd test
```

### Frontend

Para gerar a versão de produção:

```powershell
cd .\frontend
npm run build
```

Para visualizar localmente a versão de produção:

```powershell
npm run preview
```

### GitHub Actions

O workflow `.github/workflows/frontend-build.yml` automatiza a validação do frontend. Ele configura o Node.js 22, instala as dependências com `npm ci` e executa `npm run build` nos eventos configurados no próprio workflow.

## ✅ Validações realizadas

Durante a configuração do ambiente local, foram registradas as seguintes verificações:

- [x] Repositório atualizado e publicado na branch `main`.
- [x] Imagens locais dos dez personagens adicionadas ao repositório.
- [x] Backend iniciado com Spring Boot.
- [x] Conexão do backend com MySQL 8.4 confirmada.
- [x] Duas migrações Flyway validadas; esquema identificado como atualizado.
- [x] Build do frontend executado com sucesso.
- [x] Frontend iniciado com Vite e aplicação aberta localmente.
- [x] Workflow de build do frontend configurado no GitHub Actions.

Esses registros confirmam a inicialização local dos serviços e a compilação do frontend. A execução de testes automatizados do backend deve ser feita separadamente com `.\mvnw.cmd test`.

## 🔭 Próximos passos

- Validar as imagens em diferentes páginas e tamanhos de tela.
- Ampliar e revisar os dados cadastrados dos personagens.
- Executar e ampliar os testes automatizados do backend.
- Aprimorar acessibilidade, responsividade e experiência de pesquisa.
- Avaliar a publicação da aplicação em um ambiente de hospedagem.

## 🔐 Segurança

- Não enviar arquivos `.env`, senhas, tokens ou URLs de conexão com credenciais ao Git.
- Manter arquivos de exemplo apenas com valores ilustrativos.
- Configurar segredos no ambiente local ou no painel seguro da hospedagem.
- Limitar CORS às origens necessárias.
- Não registrar credenciais em logs.
- Versionar alterações do esquema do banco por meio de migrações Flyway.

---

Desenvolvido como projeto de estudo e desenvolvimento web.

**Repositório:** https://github.com/sarahrebecadev/peanuts-explorer-MVP
