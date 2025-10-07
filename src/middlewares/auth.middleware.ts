import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { ApiError } from "../errors/api.error";
import { tokenBlacklist } from "../utils/tokenBlacklist";

export interface AuthUser {
  userId: string;
  role: string;
}

// Instead of extending Express.Request directly in middleware signature,
// we’ll cast req inside after verifying.
export const authGuard = (req: Request, res: Response, next: NextFunction) => {
  const header = req.headers.authorization;
  if (!header) return next(new ApiError("Unauthorized", 401));

  const token = header.split(" ")[1];
  if (!token) return next(new ApiError("Token missing", 401));

  if (tokenBlacklist.has(token)) {
    return next(new ApiError("Token has been revoked", 401));
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_ACCESS_SECRET as string) as any;
    (req as any).user = { userId: payload.userId, role: payload.role };
    next();
  } catch {
    return next(new ApiError("Token invalid or expired", 401));
  }
};

// Role-based guard
export const requireRole = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user as AuthUser | undefined;
    if (!user || !roles.includes(user.role)) {
      return next(new ApiError("Forbidden: Insufficient permissions", 403));
    }
    next();
  };
};
