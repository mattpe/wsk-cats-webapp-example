/**
 * Common shared apidoc definitions
 */

/**
 * @apiDefine all No authentication needed.
 */

/**
 * @apiDefine token Logged in user access only
 * Valid authentication token must be provided within request.
 */

/**
 * @apiDefine BadRequestError
 * @apiError BadRequestError Invalid request.
 * @apiErrorExample Error-Response:
 *     HTTP/1.1 400 Bad Request
 *     {
 *       "error": {
 *         "message": "Error description here.",
 *         "status": 400
 *       }
 *     }
 */

/**
 * @apiDefine UnauthorizedError
 * @apiError UnauthorizedError User name or password invalid.
 * @apiErrorExample Error-Response:
 *     HTTP/1.1 401 Unauthorized
 *     {
 *       "error": {
 *         "message": "Bad username/password",
 *         "status": 401
 *       }
 *     }
 */

/**
 * @apiDefine ForbiddenError
 * @apiError ForbiddenError You are not allowed to access the resource.
 * @apiErrorExample Error-Response:
 *     HTTP/1.1 403 Forbidden
 *     {
 *       "error": {
 *         "message": "invalid token",
 *         "status": 403
 *       }
 *     }
 */

/**
 * @apiDefine NotFoundError
 * @apiError NotFoundError Resource not found.
 * @apiErrorExample Error-Response:
 *     HTTP/1.1 404 Not Found
 *     {
 *       "error": {
 *         "message": "Not found /resource",
 *         "status": 404
 *       }
 *     }
 */
