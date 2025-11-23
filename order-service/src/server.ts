import path from 'path';
import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Order from './models/Order';

dotenv.config();

// User Service Client Setup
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

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/microservices-order');
        console.log('Order Service: Connected to MongoDB');
    } catch (err) {
        console.error('Order Service: MongoDB connection error', err);
        process.exit(1);
    }
};

const createOrder = async (call: any, callback: any) => {
    try {
        const { userId, product } = call.request;

        // Verify user exists
        userServiceClient.GetUser({ id: userId }, async (err: any, user: any) => {
            if (err) {
                return callback({
                    code: grpc.status.NOT_FOUND,
                    details: 'User not found or User Service unavailable'
                });
            }

            if (!user) {
                return callback({
                    code: grpc.status.NOT_FOUND,
                    details: 'User not found'
                });
            }

            // Create Order
            const order = new Order({ userId, product });
            await order.save();
            callback(null, { id: order._id.toString(), userId: order.userId, product: order.product });
        });

    } catch (err: any) {
        callback({
            code: grpc.status.INTERNAL,
            details: err.message
        });
    }
};

const getOrder = async (call: any, callback: any) => {
    try {
        const { id } = call.request;
        const order = await Order.findById(id);
        if (!order) {
            return callback({
                code: grpc.status.NOT_FOUND,
                details: 'Order not found'
            });
        }
        callback(null, { id: order._id.toString(), userId: order.userId, product: order.product });
    } catch (err: any) {
        callback({
            code: grpc.status.INTERNAL,
            details: err.message
        });
    }
};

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
