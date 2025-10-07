import { UserRepository } from '../repositories/user.repository';
import { hashPassword, comparePassword } from '../utils/bcrypt.util';
import { generateAccessToken, generateRefreshToken } from '../utils/jwt.util';
import { IUser } from '../models/user.model';
import { ApiError } from '../errors/api.error';

export class AuthService {
  private userRepo: UserRepository;

  constructor() {
    this.userRepo = new UserRepository();
  }

  async signup(name: string, email: string, password: string, role: IUser['role']) {
    const existingUser = await this.userRepo.findByEmail(email);
    if (existingUser) throw new ApiError('User already exists', 400);

    const hashed = await hashPassword(password);
    const user = await this.userRepo.create({ name, email, password: hashed, role } as Partial<IUser>);
    return user;
  }

  async login(email: string, password: string) {
    const user = await this.userRepo.findByEmail(email);
    if (!user) throw new ApiError('User not found', 404);

    const valid = await comparePassword(password, user.password);
    if (!valid) throw new ApiError('Invalid password', 401);

    const payload = { userId: user._id.toString(), role: user.role, rtv: user.refreshTokenVersion };
    const accessToken = generateAccessToken(payload as any);
    const refreshToken = generateRefreshToken(payload as any);

    return { user, accessToken, refreshToken };
  }
}
