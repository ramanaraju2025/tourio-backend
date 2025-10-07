import { Request, Response, NextFunction } from "express";
import { UserRepository } from "../repositories/user.repository";

const userRepo = new UserRepository();

export class UserController {
  async getGuiders(req: Request, res: Response, next: NextFunction) {
    try {
      const guiders = await userRepo.findByRole("guider");
      res.json({ success: true, users: guiders });
    } catch (err) {
      next(err);
    }
  }

  async getTourists(req: Request, res: Response, next: NextFunction) {
    try {
      const tourists = await userRepo.findByRole("tourist");
      res.json({ success: true, users: tourists });
    } catch (err) {
      next(err);
    }
  }
}
