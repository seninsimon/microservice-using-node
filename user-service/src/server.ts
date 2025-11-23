import path from 'path';
import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import dotenv from 'dotenv';
import connectDB from './config/db';
import { createUser, getUser } from './controllers/userController';

dotenv.config();

const PROTO_PATH = path.join(__dirname, './proto/user.proto');

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true
});

const userProto = grpc.loadPackageDefinition(packageDefinition).user as any;

const main = async () => {
    await connectDB();
    const server = new grpc.Server();
    server.addService(userProto.UserService.service, { CreateUser: createUser, GetUser: getUser });
    const bindAddr = '127.0.0.1:50051';
    server.bindAsync(bindAddr, grpc.ServerCredentials.createInsecure(), (err, port) => {
        if (err) {
            console.error(err);
            return;
        }
        console.log(`User Service running on ${bindAddr}`);
        server.start();
    });
};

main();
