import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/microservices-order');
        console.log('Order Service: Connected to MongoDB');
    } catch (err) {
        console.error('Order Service: MongoDB connection error', err);
        process.exit(1);
    }
};

export default connectDB;
