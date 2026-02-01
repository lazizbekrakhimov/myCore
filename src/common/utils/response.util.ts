import { Response } from 'express';

export function successRes(res: Response, data: any, statusCode: number = 200) {
  return res.status(statusCode).json({
    statusCode,
    message: 'Success',
    data,
  });
}
