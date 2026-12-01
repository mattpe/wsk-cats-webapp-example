import express from 'express';
import {postUser} from '../controllers/user-controller.js';
import {validationErrors} from '../../middlewares/error-handlers.js';
import {body} from 'express-validator';
import {findUserByEmail} from '../models/user-model.js';

const userRouter = express.Router();

userRouter
  .route('/')
  /**
   * @api {post} /user/ Registration
   * @apiVersion 1.0.0
   * @apiName PostRegister
   * @apiGroup User
   * @apiPermission all
   *
   * @apiDescription Create a new user.
   *
   * @apiBody {String} name Full name of the user.
   * @apiBody {String} username Username of the user.
   * @apiBody {String} email Email address of the user.
   * @apiBody {String} password Password of the user.
   *
   * @apiParamExample {json} Request-Example:
   *    {
   *      "username": "johnd",
   *      "email": "johnd@example.com",
   *      "password": "examplepass"
   *    }
   *
   * @apiSuccess (Success 201 Created) {String} message Success message
   * @apiSuccess (Success 201 Created) {Number} user_id If of the created user.
   *
   * @apiSuccessExample Success-Response:
   * HTTP/1.1 201 Created
   * {
   *   "message": "New user added."
   *   "user_id": 1
   * }
   *
   * @apiUse BadRequestError
   */
  .post(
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
