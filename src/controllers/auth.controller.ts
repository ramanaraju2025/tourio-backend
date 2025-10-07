import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service';
import { validationResult } from 'express-validator';
import { ApiError } from '../errors/api.error';

const authService = new AuthService();

export class AuthController {
  async signup(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) throw new ApiError('Validation failed: ' + JSON.stringify(errors.array()), 400);

      const { name, email, password, role } = req.body;
      const user = await authService.signup(name, email, password, role);
      res.status(201).json({ message: 'Signup successful', user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } catch (err) {
      next(err);
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) throw new ApiError('Validation failed: ' + JSON.stringify(errors.array()), 400);

      const { email, password } = req.body;
      const { user, accessToken, refreshToken } = await authService.login(email, password);

      res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'development' ? false : true,
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000
      });

      res.status(200).json({ accessToken, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } catch (err) {
      next(err);
    }
  }
}
