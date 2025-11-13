# Products Service

This service is responsible for managing products.

## API Endpoints

* `GET /products`: Get all products.
* `GET /products/:id`: Get a product by ID.
* `POST /products`: Create a new product.
* `PUT /products/:id`: Update a product.
* `DELETE /products/:id`: Delete a product.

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
- body-parser: Parse incoming request bodies
- cors: Enable CORS
- uuid: Generate unique IDs
