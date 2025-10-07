import { User, IUser } from '../models/user.model';

export class UserRepository {
  async create(userData: Partial<IUser>): Promise<IUser> {
    const user = new User(userData);
    return user.save();
  }

  async findByEmail(email: string): Promise<IUser | null> {
    return User.findOne({ email });
  }

  async findById(id: string): Promise<IUser | null> {
    return User.findById(id);
  }

  async incrementRefreshVersion(userId: string): Promise<void> {
    await User.findByIdAndUpdate(userId, { $inc: { refreshTokenVersion: 1 } });
  }
  
  async findByRole(role: string) {
    return await User.find({ role }).select("-password");
  }

async updateGuiderRating(guiderId: string, averageRating: number) {
  await User.findByIdAndUpdate(guiderId, { averageRating });
}
}
