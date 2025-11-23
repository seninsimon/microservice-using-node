import mongoose, { Schema, Document } from 'mongoose';

export interface IOrder extends Document {
    userId: string;
    product: string;
}

const OrderSchema: Schema = new Schema({
    userId: { type: String, required: true },
    product: { type: String, required: true }
});

export default mongoose.model<IOrder>('Order', OrderSchema);
