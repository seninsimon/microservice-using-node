import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import path from 'path';

export const createGrpcClient = (protoPath: string, serviceName: string, address: string) => {
    const packageDefinition = protoLoader.loadSync(protoPath, {
        keepCase: true,
        longs: String,
        enums: String,
        defaults: true,
        oneofs: true
    });

    const proto = grpc.loadPackageDefinition(packageDefinition)[serviceName] as any;
    // Capitalize the service name for the constructor (e.g., 'user' -> 'UserService')
    // Assuming the service name in proto is 'UserService' or 'OrderService'
    // But in the original code:
    // const userProto = grpc.loadPackageDefinition(userPackageDefinition).user as any;
    // const userServiceClient = new userProto.UserService(...)

    // Let's adjust to match the specific structure or make it generic enough.
    // In the original server.ts:
    // const userProto = grpc.loadPackageDefinition(userPackageDefinition).user as any;
    // const userServiceClient = new userProto.UserService('localhost:50051', grpc.credentials.createInsecure());

    // So the package name is 'user' (lowercase) and service is 'UserService'.

    return new proto[serviceName.charAt(0).toUpperCase() + serviceName.slice(1) + 'Service'](address, grpc.credentials.createInsecure());
};

// Specific clients
const USER_PROTO_PATH = path.join(__dirname, '../proto/user.proto');
const ORDER_PROTO_PATH = path.join(__dirname, '../proto/order.proto');

// We need to load the package definition slightly differently to match the original exactly if we want to be safe.
// Original:
// const userProto = grpc.loadPackageDefinition(userPackageDefinition).user as any;
// const userServiceClient = new userProto.UserService(...)

// Let's just export the specific clients to be safe and simple.

const loadProto = (filePath: string) => {
    return protoLoader.loadSync(filePath, {
        keepCase: true,
        longs: String,
        enums: String,
        defaults: true,
        oneofs: true
    });
};

const userPackageDefinition = loadProto(USER_PROTO_PATH);
const userProto = grpc.loadPackageDefinition(userPackageDefinition).user as any;
export const userServiceClient = new userProto.UserService('localhost:50051', grpc.credentials.createInsecure());

const orderPackageDefinition = loadProto(ORDER_PROTO_PATH);
const orderProto = grpc.loadPackageDefinition(orderPackageDefinition).order as any;
export const orderServiceClient = new orderProto.OrderService('localhost:50052', grpc.credentials.createInsecure());
