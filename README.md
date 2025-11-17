# Projeto de Demonstração de Microsserviços

Este projeto é um exemplo de uma arquitetura de microsserviços, consistindo em um API Gateway e dois serviços: `users-service` e `products-service`.

## Arquitetura

A arquitetura é composta pelos seguintes serviços:

-   **API Gateway (`gateway`):** O ponto de entrada único para todas as requisições dos clientes. Ele encaminha as requisições para o serviço apropriado.
-   **Serviço de Usuários (`users-service`):** Gerencia todas as operações relacionadas a usuários.
-   **Serviço de Produtos (`products-service`):** Gerencia todas as operações relacionadas a produtos.

O Gateway escuta na porta `8080` e encaminha as requisições para os serviços de acordo com o prefixo da URL:
-   Requisições com prefixo `/users` são encaminhadas para o `users-service` (porta `3001`).
-   Requisições com prefixo `/products` são encaminhadas para o `products-service` (porta `3002`).

**Nota sobre o roteamento:** O gateway remove o prefixo da URL antes de encaminhar a requisição. Por exemplo, uma requisição para `/users/123` é encaminhada para o `users-service` como `/123`.

## Como Iniciar

Você pode iniciar todos os serviços de uma vez usando o Docker Compose, ou pode executar cada serviço individualmente.

### Usando Docker Compose (Recomendado)

Este é o método mais simples para iniciar o ambiente.

**Pré-requisitos:**
-   Docker
-   Docker Compose

**Instruções:**

1.  Clone o repositório:
    ```bash
    git clone <URL_DO_REPOSITORIO>
    cd MICROSERVICES-DEMO
    ```

2.  Execute o Docker Compose para construir as imagens e iniciar os contêineres:
    ```bash
    docker-compose up --build
    ```

    Os serviços estarão disponíveis nos seguintes endereços:
    -   **Gateway:** `http://localhost:8080`
    -   **Users Service (via Docker):** `http://localhost:3001`
    -   **Products Service (via Docker):** `http://localhost:3002`

### Executando os Serviços Individualmente

**Pré-requisitos:**
-   Node.js
-   npm

**Instruções:**

1.  Clone o repositório e instale as dependências para cada serviço:
    ```bash
    git clone <URL_DO_REPOSITORIO>
    cd MICROSERVICES-DEMO

    # Instalar dependências para cada serviço
    cd gateway && npm install && cd ..
    cd users-service && npm install && cd ..
    cd products-service && npm install && cd ..
    ```

2.  Abra três terminais separados e inicie cada serviço:

    -   **Terminal 1: Users Service**
        ```bash
        cd users-service
        npm start
        ```

    -   **Terminal 2: Products Service**
        ```bash
        cd products-service
        npm start
        ```

    -   **Terminal 3: Gateway**
        ```bash
        cd gateway
        npm start
        ```

## Endpoints da API

As requisições devem ser feitas através do Gateway (`http://localhost:8080`).

### Serviço de Usuários (`/users`)

-   `POST /users`: Cria um novo usuário.
    -   **Corpo da Requisição:** `{ "name": "string", "email": "string" }`
-   `GET /users`: Lista todos os usuários.
-   `GET /users/:id`: Obtém um usuário pelo ID.
-   `DELETE /users/:id`: Deleta um usuário pelo ID.

### Serviço de Produtos (`/products`)

-   `POST /products`: Cria um novo produto.
    -   **Corpo da Requisição:** `{ "name": "string", "price": "number" }`
-   `GET /products`: Lista todos os produtos.
-   `GET /products/:id`: Obtém um produto pelo ID.
-   `DELETE /products/:id`: Deleta um produto pelo ID.

## Desenvolvimento

Para executar qualquer um dos serviços em modo de desenvolvimento (com reinicialização automática ao salvar alterações), use o comando em seu respectivo diretório:
```bash
npm run dev
```
