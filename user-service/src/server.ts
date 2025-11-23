import path from 'path';
import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User, { IUser } from './models/User';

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

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/microservices-user');
        console.log('User Service: Connected to MongoDB');
    } catch (err) {
        console.error('User Service: MongoDB connection error', err);
        process.exit(1);
    }
};

const createUser = async (call: any, callback: any) => {
    try {
        const { name, email } = call.request;
        const user = new User({ name, email });
        await user.save();
        callback(null, { id: user._id.toString(), name: user.name, email: user.email });
    } catch (err: any) {
        callback({
            code: grpc.status.INTERNAL,
            details: err.message
        });
    }
};

const getUser = async (call: any, callback: any) => {
    try {
        const { id } = call.request;
        const user = await User.findById(id);
        if (!user) {
            return callback({
                code: grpc.status.NOT_FOUND,
                details: 'User not found'
            });
        }
        callback(null, { id: user._id.toString(), name: user.name, email: user.email });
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
