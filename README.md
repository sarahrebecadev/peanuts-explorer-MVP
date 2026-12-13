# Peanuts Explorer MVP

Enciclopédia digital, simples e responsiva, para explorar personagens, histórias e curiosidades do universo Peanuts.

> **Status:** MVP em desenvolvimento. A aplicação já pode ser executada localmente, com frontend, backend e banco de dados integrados. Imagens e informações históricas devem ser publicadas somente após verificação das fontes e das permissões de uso.

## Sobre o projeto

O **Peanuts Explorer** é uma aplicação web desenvolvida para reunir informações sobre personagens do universo Peanuts em um só lugar. O MVP permite visualizar personagens, pesquisar pelo nome e consultar páginas individuais com descrições, personalidade, datas, aparições, curiosidades e fontes disponíveis.

A aplicação está organizada em três partes principais:

- **Frontend:** interface web construída com React e TypeScript.
- **Backend:** API REST desenvolvida com Java e Spring Boot.
- **Banco de dados:** MySQL, com controle de versões do esquema por Flyway.

## Funcionalidades implementadas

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
- Exibição de um espaço reservado acessível quando nenhuma imagem está disponível.

Não fazem parte do MVP atual: autenticação, cadastro público de conteúdo ou painel administrativo.

## Tecnologias utilizadas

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
| Java 21 | Versão-alvo configurada para o projeto. |
| Spring Boot 3.5.7 | Estrutura e execução da aplicação. |
| Spring Web | Criação dos endpoints REST. |
| Spring Data JPA | Persistência e consulta dos dados. |
| Hibernate | Mapeamento entre entidades Java e tabelas. |
| Bean Validation | Validação de dados. |
| Maven Wrapper | Gerenciamento de dependências e execução do backend. |
| Springdoc OpenAPI | Documentação da API e Swagger UI. |

### Banco de dados e infraestrutura

| Tecnologia | Utilização |
|---|---|
| MySQL 8.4 | Armazenamento dos personagens e informações relacionadas. |
| Flyway | Controle versionado das alterações do banco. |
| Docker | Execução do banco em ambiente local. |
| Docker Compose | Configuração e inicialização do MySQL. |

### Versionamento e automação

- **Git e GitHub:** versionamento e hospedagem do código.
- **GitHub Actions:** workflow de integração contínua para instalar as dependências do frontend e executar o build automaticamente em alterações relevantes na branch `main` e em pull requests.

## Arquitetura e estrutura do projeto

O frontend consome a API REST do backend. O backend processa as requisições, consulta os dados no MySQL por meio do Spring Data JPA e devolve as respostas em JSON.

```text
peanuts-explorer-MVP/
├── .github/
│   └── workflows/
│       └── frontend-build.yml   # Build automático do frontend
├── frontend/
│   ├── public/
│   │   └── images/
│   │       └── characters/      # Imagens locais dos personagens
│   └── src/
│       ├── services/            # Comunicação com a API
│       ├── styles/              # Estilos CSS
│       ├── App.tsx               # Páginas, componentes e rotas
│       └── main.tsx              # Inicialização do frontend
├── backend/
│   └── src/
│       ├── main/
│       │   ├── java/             # Código Java da API
│       │   └── resources/
│       │       └── db/
│       │           └── migration/ # Migrations do Flyway
│       └── test/                 # Testes automatizados
├── compose.yaml                 # Configuração do MySQL
└── README.md
```

## Imagens dos personagens

As imagens locais utilizadas como alternativa ficam em:

```text
frontend/public/images/characters/
```

O nome de cada arquivo deve corresponder ao `slug` do personagem retornado pela API, com a extensão `.webp`. Por exemplo:

```text
frontend/public/images/characters/snoopy.webp
```

No navegador, arquivos dessa pasta são disponibilizados pelo Vite a partir da raiz do site. Assim, o exemplo acima é acessado por:

```text
/images/characters/snoopy.webp
```

O serviço do frontend mantém URLs externas e normaliza caminhos locais. O componente de imagem tenta primeiro o endereço cadastrado no personagem e, se necessário, tenta o arquivo local correspondente ao slug. Se as duas tentativas falharem, apresenta um espaço reservado.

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

## Requisitos para executar localmente

- Git.
- Node.js e npm.
- Java 21 ou compatível com a versão-alvo do projeto.
- Docker Desktop em execução, para iniciar o MySQL pelo Docker Compose.

O Maven é obtido pelo Maven Wrapper incluído no projeto.

## Como executar no Windows (PowerShell)

O ambiente local foi executado com sucesso seguindo este fluxo. São necessárias **três janelas do PowerShell**, uma para o banco de dados (quando iniciado pelo terminal), uma para o backend e outra para o frontend.

### 1. Baixar o projeto

Para clonar o repositório:

```powershell
git clone https://github.com/sarahrebecadev/peanuts-explorer-MVP.git
cd peanuts-explorer-MVP
```

Se o projeto já estiver baixado, abra o PowerShell na pasta principal do projeto. Exemplo de caminho:

```powershell
cd "C:\caminho\da\pasta\peanuts-explorer-MVP"
```

Substitua o caminho de exemplo pelo local real em que a pasta foi salva.

### 2. Iniciar o banco de dados

Na primeira janela do PowerShell, na pasta principal do projeto, execute:

```powershell
docker compose up -d mysql
```

O comando inicia o serviço MySQL definido em `compose.yaml`. O banco utiliza o volume Docker `peanuts_mysql_data` para persistir os dados.

### 3. Iniciar o backend

Abra a segunda janela do PowerShell e entre na pasta principal do projeto. Depois, execute:

```powershell
cd .\backend
.\mvnw.cmd spring-boot:run
```

Aguarde a mensagem de inicialização do Spring Boot. Quando aparecer algo semelhante a `Started PeanutsExplorerApplication`, o backend estará em execução.

Endereços locais:

- API: http://localhost:8080
- Swagger UI: http://localhost:8080/swagger-ui.html

**Mantenha essa janela aberta** enquanto estiver utilizando o site.

### 4. Instalar as dependências e iniciar o frontend

Abra a terceira janela do PowerShell e entre na pasta principal do projeto. Depois, execute:

```powershell
cd .\frontend
npm install
npm run dev
```

O `npm install` instala as dependências do frontend. Normalmente, basta executá-lo novamente quando as dependências do projeto forem alteradas ou quando estiver configurando o ambiente pela primeira vez.

Quando o Vite apresentar o endereço local, abra:

http://localhost:5173

**Mantenha essa janela aberta** enquanto estiver utilizando o site.

### 5. Resumo dos terminais

| Janela | Diretório | Comando principal |
|---|---|---|
| 1 — Banco | Pasta principal | `docker compose up -d mysql` |
| 2 — Backend | `backend/` | `./mvnw.cmd spring-boot:run` |
| 3 — Frontend | `frontend/` | `npm run dev` |

Para encerrar os processos, use `Ctrl + C` nos terminais do frontend e backend. Para parar o banco, na pasta principal, execute `docker compose stop mysql`.

## Configuração do ambiente

O projeto possui arquivos de exemplo para as variáveis de ambiente. Quando necessário, consulte:

- `.env.example` na raiz do projeto.
- `backend/.env.example`.
- `frontend/.env.example`.

O Spring Boot não carrega automaticamente arquivos `.env`. As variáveis de conexão devem estar disponíveis no ambiente em que o backend é iniciado.

Para o frontend, a variável `VITE_API_BASE_URL` define o endereço da API. No desenvolvimento local, o valor padrão utilizado pelo serviço é:

```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

Se o seu banco local já estiver configurado com outro usuário ou senha, mantenha os valores correspondentes no seu ambiente. **Nunca publique senhas, tokens ou arquivos `.env` com credenciais no GitHub.**

## Endpoints principais da API

Prefixo: `/api/v1`.

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/characters` | Lista personagens com paginação. |
| GET | `/characters/search?name=snoopy` | Pesquisa personagens pelo nome. |
| GET | `/characters/{slug}` | Retorna os detalhes de um personagem. |

A documentação interativa da API fica disponível, por padrão, em http://localhost:8080/swagger-ui.html.

## Verificação, build e automação

### Backend

Para executar os testes automatizados no Windows PowerShell:

```powershell
cd .\backend
.\mvnw.cmd test
```

Para iniciar o servidor local:

```powershell
.\mvnw.cmd spring-boot:run
```

### Frontend

Para verificar os tipos e gerar a versão de produção:

```powershell
cd .\frontend
npm run build
```

Para visualizar localmente a versão de produção gerada:

```powershell
npm run preview
```

### GitHub Actions

O workflow `.github/workflows/frontend-build.yml` executa automaticamente:

1. Checkout do repositório.
2. Configuração do Node.js 22.
3. Instalação das dependências com `npm ci`.
4. Compilação do frontend com `npm run build`.

O workflow é acionado por alterações relevantes no frontend ou no próprio arquivo de workflow, em pushes para `main` e em pull requests.

## O que já foi executado e validado

Durante a configuração do ambiente local, foram concluídas as seguintes etapas:

- [x] Projeto atualizado e publicado na branch `main` do GitHub.
- [x] Arquivos locais dos dez personagens organizados em `frontend/public/images/characters/` e enviados ao repositório.
- [x] Backend iniciado com `.\mvnw.cmd spring-boot:run`.
- [x] Conexão do backend com o MySQL 8.4 confirmada.
- [x] Validação das duas migrations existentes pelo Flyway; esquema do banco identificado como atualizado.
- [x] Frontend compilado com sucesso usando `npm run build`.
- [x] Frontend iniciado em ambiente de desenvolvimento com Vite.
- [x] Aplicação aberta e executada localmente em http://localhost:5173.
- [x] Workflow de build automático do frontend configurado no GitHub Actions.

Essas verificações confirmam a inicialização local dos serviços e a compilação do frontend. Os testes automatizados do backend devem ser executados separadamente com `.\mvnw.cmd test`.

## Próximos passos

- Validar visualmente as imagens em todas as páginas e tamanhos de tela.
- Ampliar e revisar os dados cadastrados dos personagens.
- Executar e ampliar os testes automatizados do backend.
- Continuar aprimorando acessibilidade, responsividade e experiência de pesquisa.
- Avaliar a publicação da aplicação em um ambiente de hospedagem.

## Segurança

- Não enviar arquivos `.env`, senhas, tokens ou URLs de conexão com credenciais ao Git.
- Utilizar arquivos `.env.example` somente com nomes de variáveis e valores ilustrativos.
- Configurar segredos no ambiente local ou no painel seguro da hospedagem.
- Limitar CORS às origens necessárias.
- Não registrar credenciais em logs.
- Utilizar Flyway para versionar alterações no esquema do banco.

---

Desenvolvido como projeto de estudo e desenvolvimento web.
