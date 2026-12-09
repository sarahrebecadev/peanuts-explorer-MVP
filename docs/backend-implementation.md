# Guia de implementação do backend

## Como as camadas se conectam

1. **Controller** recebe a requisição HTTP, lê parâmetros e devolve JSON.
2. **Service** aplica as regras da aplicação e transforma entidades em DTOs.
3. **Repository** consulta o MySQL usando Spring Data JPA.
4. **Entity** representa uma tabela do banco.
5. **DTO** define quais campos a API pode devolver; evita expor diretamente as entidades JPA.

## Estrutura implementada

- `character/entity`: `CharacterEntity`, `AppearanceEntity`, `CuriosityEntity`, `SourceEntity`.
- `character/repository/CharacterRepository.java`: consultas ao banco.
- `character/service/CharacterService.java`: regras de listagem, detalhe e pesquisa.
- `character/controller/CharacterController.java`: rotas HTTP.
- `character/dto`: formatos JSON de resumo e detalhe.
- `common/ApiExceptionHandler.java`: respostas HTTP para erros.
- `src/test`: testes da camada web e do service.

## Banco de dados

- Script independente para criar o banco: `database/peanuts_explorer_mysql.sql`.
- Migração automática da aplicação: `backend/src/main/resources/db/migration/V1__create_initial_schema.sql`.
- No uso normal com Spring Boot, configure as variáveis de conexão e deixe o Flyway criar as tabelas. Não execute o script independente e a migração V1 no mesmo banco já criado, pois ambos representam o esquema inicial.

## Executar localmente

1. Instale Java 21, Maven e Docker Desktop.
2. Na raiz do projeto, configure as variáveis conforme `.env.example` e inicie o MySQL com `docker compose up -d`.
3. Configure no ambiente do backend `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME` e `SPRING_DATASOURCE_PASSWORD`. A URL local costuma seguir o formato `jdbc:mysql://localhost:3306/peanuts_explorer`.
4. No terminal, entre em `backend` e execute `./mvnw test` se o Maven Wrapper estiver disponível; caso contrário, execute `mvn test`.
5. Para iniciar a API, execute `mvn spring-boot:run`.

No Windows PowerShell, use `mvn test` e `mvn spring-boot:run` se o Maven estiver instalado. Não coloque senhas reais em arquivos versionados.

## Testar as três consultas manualmente

- Listagem: `GET http://localhost:8080/api/v1/characters?page=0&size=12`
- Detalhe: `GET http://localhost:8080/api/v1/characters/snoopy`
- Pesquisa: `GET http://localhost:8080/api/v1/characters/search?name=snoo`

A API só retornará personagens depois que houver registros inseridos no banco. Nenhum dado biográfico fictício foi incluído como seed.

## Testes automatizados

- `CharacterControllerTest`: valida requisições HTTP, JSON, paginação, pesquisa, 400 e 404.
- `CharacterServiceTest`: valida listagem, detalhe, pesquisa e slug inexistente.
- Execute `mvn test` dentro da pasta `backend`.

Os testes do controller usam um service simulado e os testes do service usam um repository simulado. Eles verificam as camadas da aplicação sem exigir um MySQL ativo. Ainda é recomendável adicionar testes de integração com MySQL/Testcontainers antes do deploy.
