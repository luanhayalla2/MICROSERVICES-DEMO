# Gateway Service

The Gateway service acts as an API gateway for the microservices architecture, routing requests to the appropriate service.

## Features

- Request routing to Users and Products services
- Logging with Morgan
- CORS support

## API Endpoints

The gateway routes requests to the following services:

### Users Service Routes
- `GET /users`: Get all users
- `GET /users/:id`: Get a user by ID
- `POST /users`: Create a new user
- `PUT /users/:id`: Update a user
- `DELETE /users/:id`: Delete a user

### Products Service Routes
- `GET /products`: Get all products
- `GET /products/:id`: Get a product by ID
- `POST /products`: Create a new product
- `PUT /products/:id`: Update a product
- `DELETE /products/:id`: Delete a product

## How to run

1. `npm install`
2. `npm start`

## Development

Run in development mode with nodemon:

```
npm run dev
```

## Dependencies

- express: Web framework
- http-proxy-middleware: Proxy middleware for routing
- morgan: HTTP request logger
