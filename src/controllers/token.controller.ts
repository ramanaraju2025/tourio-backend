import { Request, Response, NextFunction } from 'express';
import { UserRepository } from '../repositories/user.repository';
import { verifyRefreshToken, generateAccessToken, generateRefreshToken } from '../utils/jwt.util';
import { ApiError } from '../errors/api.error';
import { tokenBlacklist } from "../utils/tokenBlacklist";

const userRepo = new UserRepository();

export class TokenController {
  async refresh(req: Request, res: Response, next: NextFunction) {
    try {
      const token = req.cookies?.refreshToken;
      if (!token) throw new ApiError('Refresh token missing', 401);

      const payload = verifyRefreshToken(token);
      const user = await userRepo.findById(payload.userId);
      if (!user) throw new ApiError('User not found', 401);

      if ((payload as any).rtv !== undefined) {
        if (user.refreshTokenVersion !== (payload as any).rtv) {
          throw new ApiError('Refresh token revoked', 401);
        }
      }

      // rotate: issue new refresh token with current rtv
      const newPayload = { userId: user._id.toString(), role: user.role, rtv: user.refreshTokenVersion };
      const newAccess = generateAccessToken(newPayload as any);
      const newRefresh = generateRefreshToken(newPayload as any);

      res.cookie('refreshToken', newRefresh, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'development' ? false : true,
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000
      });

      return res.json({ accessToken: newAccess });
    } catch (err) {
      next(err);
    }
  }
async logout(req: Request, res: Response, next: NextFunction) {
    try {
      const authHeader = req.headers.authorization;
      const accessToken = authHeader?.startsWith("Bearer ")
        ? authHeader.split(" ")[1]
        : null;

      if (accessToken) {
        // Add to blacklist
        tokenBlacklist.add(accessToken);
      }

      // Optional: also revoke refresh token version for extra security
      const refreshToken = req.cookies?.refreshToken;
      if (refreshToken) {
        const payload = verifyRefreshToken(refreshToken);
        if (payload?.userId) {
          await userRepo.incrementRefreshVersion(payload.userId);
        }
      }

      // Clear refresh cookie
      res.clearCookie("refreshToken");
      return res.json({ ok: true, message: "Logged out successfully" });
    } catch (err) {
      next(err);
    }
  }
}
