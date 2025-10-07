import { Router } from 'express';
import { authGuard } from '../middlewares/auth.middleware';
import { requireRole } from '../middlewares/role.middleware';

const router = Router();

router.get('/profile', authGuard, (req, res) => {
  // @ts-ignore
  res.json({ message: 'This is a protected profile route', user: req.user });
});

router.get('/admin', authGuard, requireRole(['admin']), (req, res) => {
  res.json({ message: 'Admin-only content' });
});

export default router;
