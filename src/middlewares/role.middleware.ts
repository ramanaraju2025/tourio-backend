import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.middleware';
import { ApiError } from '../errors/api.error';

export const requireRole = (roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) return next(new ApiError('Unauthorized', 401));
    if (!roles.includes(req.user.role)) return next(new ApiError('Forbidden', 403));
    next();
  };
};
