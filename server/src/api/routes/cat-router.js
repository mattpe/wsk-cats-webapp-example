import express from 'express';
import {
  deleteCat,
  getAllCats,
  getCatById,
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
  .get(getAllCats)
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
  .get(param('id').isInt(), validationErrors, getCatById)
  .delete(authenticateToken, deleteCat)
  // add authentication and validators:
  .put(putCat);

export default catRouter;
