import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { TokenController } from '../controllers/token.controller';
import { signupValidator, loginValidator } from '../validators/auth.validator';

const router = Router();
const controller = new AuthController();
const tokenController = new TokenController();

router.post('/signup', signupValidator, (req, res, next) => controller.signup(req, res, next));
router.post('/login', loginValidator, (req, res, next) => controller.login(req, res, next));
router.post('/refresh', (req, res, next) => tokenController.refresh(req, res, next));
router.post('/logout', (req, res, next) => tokenController.logout(req, res, next));

export default router;
