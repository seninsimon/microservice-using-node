# MERN + gRPC Microservices Project

This project demonstrates a microservice architecture using Node.js, TypeScript, MongoDB, and gRPC.

## Architecture

- **User Service** (Port 50051): gRPC service for managing users.
- **Order Service** (Port 50052): gRPC service for managing orders. Calls User Service to verify users.
- **API Gateway** (Port 3000): Express REST API that translates HTTP requests to gRPC calls.

## Prerequisites

- Node.js
- MongoDB (running on `localhost:27017`)

## Setup & Run

1.  **Install Dependencies**
    Run `npm install` in each directory:
    ```bash
    cd user-service && npm install
    cd ../order-service && npm install
    cd ../api-gateway && npm install
    ```

2.  **Start Services**
    Open 3 separate terminals:

    **Terminal 1 (User Service):**
    ```bash
    cd user-service
    npm start
    ```

    **Terminal 2 (Order Service):**
    ```bash
    cd order-service
    npm start
    ```

    **Terminal 3 (API Gateway):**
    ```bash
    cd api-gateway
    npm start
    ```

## Testing

Use Postman or curl to test the endpoints.

### 1. Create User
**POST** `http://localhost:3000/api/users`
Body (JSON):
```json
{
    "name": "Alice",
    "email": "alice@example.com"
}
```
*Response: Returns the created user object with ID.*

### 2. Get User
**GET** `http://localhost:3000/api/users/<USER_ID>`

### 3. Create Order
**POST** `http://localhost:3000/api/orders`
Body (JSON):
```json
{
    "userId": "<USER_ID_FROM_STEP_1>",
    "product": "Laptop"
}
```
*Response: Returns the created order object.*

### 4. Get Order
**GET** `http://localhost:3000/api/orders/<ORDER_ID>`
