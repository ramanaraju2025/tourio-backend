import { body } from 'express-validator';

export const signupValidator = [
  body('name').isString().isLength({ min: 2 }),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  body('role').isIn(['tourist','guider','admin'])
];

export const loginValidator = [
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
];
