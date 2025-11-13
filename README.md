# Microservices Demo

This project demonstrates a microservices architecture with three services: Gateway, Users Service, and Products Service.

## Services

### Gateway
The Gateway service acts as an API gateway, routing requests to the appropriate microservice.

### Users Service
The Users Service manages user-related operations.

### Products Service
The Products Service manages product-related operations.

## Getting Started

### Prerequisites
- Node.js
- npm

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd MICROSERVICES-DEMO
   ```

2. Install dependencies for each service:
   ```
   # Gateway
   cd gateway
   npm install

   # Users Service
   cd ../users-service
   npm install

   # Products Service
   cd ../products-service
   npm install
   ```

### Running the Services

1. Start the Users Service:
   ```
   cd users-service
   npm start
   ```

2. Start the Products Service:
   ```
   cd products-service
   npm start
   ```

3. Start the Gateway:
   ```
   cd gateway
   npm start
   ```

## API Endpoints

### Gateway
- Routes requests to Users and Products services.

### Users Service
- `GET /users`: Get all users.
- `GET /users/:id`: Get a user by ID.
- `POST /users`: Create a new user.
- `PUT /users/:id`: Update a user.
- `DELETE /users/:id`: Delete a user.

### Products Service
- `GET /products`: Get all products.
- `GET /products/:id`: Get a product by ID.
- `POST /products`: Create a new product.
- `PUT /products/:id`: Update a product.
- `DELETE /products/:id`: Delete a product.

## Development

Each service can be run in development mode with nodemon for automatic restarts:

```
npm run dev
```

## Docker

Each service includes a Dockerfile for containerization.

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Submit a pull request.

## License

This project is licensed under the MIT License.
