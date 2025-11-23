import * as grpc from '@grpc/grpc-js';
import Order from '../models/Order';
import { userServiceClient } from '../utils/grpcClient';

export const createOrder = async (call: any, callback: any) => {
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

export const getOrder = async (call: any, callback: any) => {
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
