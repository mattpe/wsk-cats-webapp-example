import express from 'express';
import {postUser} from '../controllers/user-controller.js';
import {validationErrors} from '../../middlewares/error-handlers.js';
import {body} from 'express-validator';
import {findUserByEmail} from '../models/user-model.js';

const userRouter = express.Router();

userRouter.route('/').post(
  body('username')
    .isAlphanumeric()
    .withMessage('must be alphanumeric')
    .isLength({min: 3, max: 200})
    .withMessage('must at least 3 chars long'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('required')
    .isEmail()
    .withMessage('must be valid email address')
    .custom((email) => {
      // Check if email already in use
      const user = findUserByEmail(email);
      if (!user.email) {
        return true;
      }
    })
    .withMessage('email address already taken'),
  // TODO: add validators for all fields here
  body('password')
    .trim()
    .isLength({min: 5})
    .withMessage('must be at least 5 chars long'),
  validationErrors,
  postUser
);

export default userRouter;
