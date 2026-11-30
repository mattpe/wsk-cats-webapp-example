/**
 * Generic HTTP request logger
 *
 * @param {*} req
 * @param {*} res
 * @param {*} next
 */
const logRequest = (req, res, next) => {
  console.log(new Date().toISOString(), '-', req.method, req.path);
  next();
};

export {logRequest};
