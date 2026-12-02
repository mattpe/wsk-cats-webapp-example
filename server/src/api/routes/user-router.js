import express from 'express';
import {deleteUser, postUser} from '../controllers/user-controller.js';
import {validationErrors} from '../../middlewares/error-handlers.js';
import {body, param} from 'express-validator';
import {findUserByEmail, findUserByUsername} from '../models/user-model.js';
import {authenticateToken} from '../../middlewares/authentication.js';

const userRouter = express.Router();

userRouter
  .route('/')
  /**
   * @api {post} /users/ Registration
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
      .withMessage('must at least 3 chars long')
      .custom(async (usernmame) => {
        // Check if username already in use
        const user = await findUserByUsername(usernmame);
        if (user) {
          throw new Error('Username already in use');
        }
      })
      .withMessage('username already taken'),
    body('email')
      .trim()
      .notEmpty()
      .withMessage('required')
      .isEmail()
      .withMessage('must be valid email address')
      .custom(async (email) => {
        // Check if email already in use
        const user = await findUserByEmail(email);
        if (user) {
          throw new Error('E-mail already in use');
        }
      })
      .withMessage('email address already taken'),
    body('password')
      .trim()
      .isLength({min: 5}) // should much longer in real world production, but for testing purposes we can use shorter passwords
      .withMessage('must be at least 5 chars long'),
    validationErrors,
    postUser
  );
userRouter
  .route('/:id')
  /**
   * @api {delete} /users/:id Delete user by id
   * @apiVersion 1.0.0
   * @apiName DeleteUserById
   * @apiGroup User
   * @apiPermission token
   *
   * @apiDescription Delete user by id. User can delete only their own account, unless the user is an admin.
   *
   * @apiParam {Number} userId User unique ID.
   *
   * @apiSuccess (Success 200 OK) {String} message Success message.
   * @apiSuccessExample Success-Response:
   * HTTP/1.1 200 OK
   * {
   *   "message": "User deleted."
   * }
   *
   * @apiUse BadRequestError
   * @apiUse NotFoundError
   * @apiUse ForbiddenError
   */
  .delete(authenticateToken, param('id').isInt(), validationErrors, deleteUser);

export default userRouter;
