import { Request, Response } from 'express';
import { orderServiceClient } from '../utils/grpcClient';

export const createOrder = (req: Request, res: Response) => {
    const { userId, product } = req.body;
    orderServiceClient.CreateOrder({ userId, product }, (err: any, response: any) => {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(response);
        }
    });
};

export const getOrder = (req: Request, res: Response) => {
    const { id } = req.params;
    orderServiceClient.GetOrder({ id }, (err: any, response: any) => {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(response);
        }
    });
};
