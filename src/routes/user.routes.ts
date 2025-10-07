import { Router } from "express";
import { authGuard } from "../middlewares/auth.middleware";
import { UserController } from "../controllers/user.controller";

const router = Router();
const controller = new UserController();

router.get(
  "/guiders",
  authGuard,
  (req, res, next) => controller.getGuiders(req, res, next)
);

router.get(
  "/tourists",
  authGuard,
  (req, res, next) => controller.getTourists(req, res, next)
);

export default router;
