import express from 'express';
import {
  deleteCat,
  getAllCats,
  getCatById,
  getCatsByUserId,
  postCat,
  putCat,
} from '../controllers/cat-controller.js';
import {createThumbnail, upload} from '../../middlewares/upload.js';
import {authenticateToken} from '../../middlewares/authentication.js';
import {body, param} from 'express-validator';
import {validationErrors} from '../../middlewares/error-handlers.js';

const catRouter = express.Router();

// Kaikki /api/v1/cats reitit
catRouter
  .route('/')
  /**
   * @api {get} /cats Get all cats
   * @apiVersion 1.0.0
   * @apiName GetAllCats
   * @apiGroup Cat
   * @apiPermission all
   *
   * @apiDescription Get all cats.
   *
   * @apiSuccess (Success 200 OK) {Object[]} cats List of cats.
   * @apiSuccess (Success 200 OK) {Number} cats.cat_id Unique ID of the cat.
   * @apiSuccess (Success 200 OK) {String} cats.cat_name Name of the cat.
   * @apiSuccess (Success 200 OK) {String} cats.birthdate Birthdate of the cat.
   * @apiSuccess (Success 200 OK) {Number} cats.weight Weight of the cat in kg.
   * @apiSuccess (Success 200 OK) {String} cats.filename Relative path to the image of the cat.
   * @apiSuccess (Success 200 OK) {Number} cats.owner_id User id of the owner.
   * @apiSuccess (Success 200 OK) {String} cats.ownername Username of the owner.
   */
  .get(getAllCats)
  /**
   * @api {post} /cats Create new cat
   * @apiVersion 1.0.0
   * @apiName PostCat
   * @apiGroup Cat
   * @apiPermission token
   *
   * @apiDescription Create a new cat (Use FormData object).
   *
   * @apiBody {String} cat_name Name of the cat.
   * @apiBody {String} birthdate Birthdate of the cat ("YYYY-MM-DD").
   * @apiBody {Number} weight Weight of the cat in kg.
   * @apiBody {File} image Image of the cat.
   *
   */
  .post(
    authenticateToken,
    upload.single('image'),
    body('cat_name').trim().isLength({min: 2, max: 90}),
    body('weight').isFloat({min: 0.1, max: 30}),
    body('birthdate').isDate(),
    validationErrors,
    createThumbnail,
    postCat
  );
// Kaikki /api/v1/cats/:id reitit
catRouter
  .route('/:id')
  /**
   * @api {get} /cats/:id Get cat by id
   * @apiVersion 1.0.0
   * @apiName GetCatById
   * @apiGroup Cat
   * @apiPermission all
   *
   * @apiDescription Get cat by id.
   *
   * @apiParam {Number} id Cat unique ID.
   *
   * @apiSuccess (Success 200 OK) {Number} cat_id Unique ID of the cat.
   * @apiSuccess (Success 200 OK) {String} cat_name Name of the cat.
   * @apiSuccess (Success 200 OK) {String} birthdate Birthdate of the cat.
   * @apiSuccess (Success 200 OK) {Number} weight Weight of the cat in kg.
   * @apiSuccess (Success 200 OK) {String} filename Relative path to the image of the cat.
   * @apiSuccess (Success 200 OK) {Number} owner_id User id of the owner.
   * @apiSuccess (Success 200 OK) {String} ownername Username of the owner.
   *
   * @apiSuccessExample Success-Response:
   * HTTP/1.1 200 OK
   * {
   *   "cat_id": 15,
   *   "cat_name": "Misu",
   *   "birthdate": "2020-01-01",
   *   "weight": 4.5,
   *   "filename": "/images/filename",
   *   "owner_id": 4,
   *   "ownername": "johnd"
   * }
   *
   * @apiUse BadRequestError
   * @apiUse NotFoundError
   */
  .get(param('id').isInt(), validationErrors, getCatById)
  /**
   * @api {delete} /cats/:id Delete cat by id
   * @apiVersion 1.0.0
   * @apiName DeleteCatById
   * @apiGroup Cat
   * @apiPermission token
   *
   * @apiDescription Delete cat by id.
   *
   * @apiParam {Number} id Cat unique ID.
   *
   * @apiSuccess (Success 200 OK) {String} message Success message.
   * @apiSuccessExample Success-Response:
   * HTTP/1.1 200 OK
   * {
   *   "message": "Cat removed!"
   * }
   *
   * @apiUse BadRequestError
   * @apiUse NotFoundError
   */
  .delete(authenticateToken, param('id').isInt(), validationErrors, deleteCat)
  /**
   * @api {put} /cats/:id Update cat by id
   * @apiVersion 1.0.0
   * @apiName PutCatById
   * @apiGroup Cat
   * @apiPermission token
   *
   * @apiDescription Update cat by id.
   *
   * @apiParam {Number} id Cat unique ID.
   *
   * @apiBody {String} cat_name Name of the cat.
   * @apiBody {String} birthdate Birthdate of the cat ("YYYY-MM-DD").
   * @apiBody {Number} weight Weight of the cat in kg.
   *
   * @apiParamExample {json} Request-Example:
   *    {
   *      "cat_name": "Misu",
   *      "birthdate": "2020-01-01",
   *      "weight": 4.5
   *    }
   * @apiSuccess (Success 200 OK) {String} message Success message.
   * @apiSuccessExample Success-Response:
   * HTTP/1.1 200 OK
   * {
   *   "message": "Cat updated!"
   * }
   *
   * @apiUse BadRequestError
   * @apiUse NotFoundError
   */
  .put(
    authenticateToken,
    param('id').isInt(),
    body('cat_name').trim().isLength({min: 2, max: 90}),
    body('weight').isFloat({min: 0.1, max: 30}),
    body('birthdate').isDate(),
    validationErrors,
    putCat
  );

catRouter
  .route('/user/:userId')
  /**
   * @api {get} /cats/user/:userId Get cats by user id
   * @apiVersion 1.0.0
   * @apiName GetCatsByUserId
   * @apiGroup Cat
   * @apiPermission all
   *
   * @apiDescription Get cats by user id.
   *
   * @apiParam {Number} userId User unique ID.
   *
   * @apiSuccess (Success 200 OK) {Object[]} cats List of cats.
   * @apiSuccess (Success 200 OK) {Number} cats.cat_id Unique ID of the cat.
   * @apiSuccess (Success 200 OK) {String} cats.cat_name Name of the cat.
   * @apiSuccess (Success 200 OK) {String} cats.birthdate Birthdate of the cat.
   * @apiSuccess (Success 200 OK) {Number} cats.weight Weight of the cat in kg.
   * @apiSuccess (Success 200 OK) {String} cats.filename Relative path to the image
   */
  .get(param('userId').isInt(), validationErrors, getCatsByUserId);

export default catRouter;
