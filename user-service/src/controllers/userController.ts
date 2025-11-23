import * as grpc from '@grpc/grpc-js';
import User from '../models/User';

export const createUser = async (call: any, callback: any) => {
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

export const getUser = async (call: any, callback: any) => {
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
