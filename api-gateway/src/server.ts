import express from 'express';
import bodyParser from 'body-parser';
import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import path from 'path';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// User Service Client
const USER_PROTO_PATH = path.join(__dirname, './proto/user.proto');
const userPackageDefinition = protoLoader.loadSync(USER_PROTO_PATH, {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true
});
const userProto = grpc.loadPackageDefinition(userPackageDefinition).user as any;
const userServiceClient = new userProto.UserService('localhost:50051', grpc.credentials.createInsecure());

// Order Service Client
const ORDER_PROTO_PATH = path.join(__dirname, './proto/order.proto');
const orderPackageDefinition = protoLoader.loadSync(ORDER_PROTO_PATH, {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true
});
const orderProto = grpc.loadPackageDefinition(orderPackageDefinition).order as any;
const orderServiceClient = new orderProto.OrderService('localhost:50052', grpc.credentials.createInsecure());

// REST Routes

// Create User
app.post('/api/users', (req, res) => {
    const { name, email } = req.body;
    userServiceClient.CreateUser({ name, email }, (err: any, response: any) => {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(response);
        }
    });
});

// Get User
app.get('/api/users/:id', (req, res) => {
    const { id } = req.params;
    userServiceClient.GetUser({ id }, (err: any, response: any) => {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(response);
        }
    });
});

// Create Order
app.post('/api/orders', (req, res) => {
    const { userId, product } = req.body;
    orderServiceClient.CreateOrder({ userId, product }, (err: any, response: any) => {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(response);
        }
    });
});

// Get Order
app.get('/api/orders/:id', (req, res) => {
    const { id } = req.params;
    orderServiceClient.GetOrder({ id }, (err: any, response: any) => {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(response);
        }
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`API Gateway running on port ${PORT}`);
});
