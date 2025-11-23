import path from 'path';
import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import dotenv from 'dotenv';
import connectDB from './config/db';
import { createOrder, getOrder } from './controllers/orderController';

dotenv.config();

// Order Service Setup
const ORDER_PROTO_PATH = path.join(__dirname, './proto/order.proto');
const orderPackageDefinition = protoLoader.loadSync(ORDER_PROTO_PATH, {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true
});
const orderProto = grpc.loadPackageDefinition(orderPackageDefinition).order as any;

const main = async () => {
    await connectDB();
    const server = new grpc.Server();
    server.addService(orderProto.OrderService.service, { CreateOrder: createOrder, GetOrder: getOrder });
    const bindAddr = '0.0.0.0:50052';
    server.bindAsync(bindAddr, grpc.ServerCredentials.createInsecure(), (err, port) => {
        if (err) {
            console.error(err);
            return;
        }
        console.log(`Order Service running on ${bindAddr}`);
        server.start();
    });
};

main();
