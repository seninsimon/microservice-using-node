import { Request, Response } from 'express';
import { userServiceClient } from '../utils/grpcClient';

export const createUser = (req: Request, res: Response) => {
    const { name, email } = req.body;
    userServiceClient.CreateUser({ name, email }, (err: any, response: any) => {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(response);
        }
    });
};

export const getUser = (req: Request, res: Response) => {
    const { id } = req.params;
    userServiceClient.GetUser({ id }, (err: any, response: any) => {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(response);
        }
    });
};
