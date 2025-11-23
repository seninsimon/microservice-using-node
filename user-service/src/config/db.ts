import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/microservices-user');
        console.log('User Service: Connected to MongoDB');
    } catch (err) {
        console.error('User Service: MongoDB connection error', err);
        process.exit(1);
    }
};

export default connectDB;
