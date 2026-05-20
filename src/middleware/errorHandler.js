const { sendError } = require('../utils/errors');

function errorHandler(err, req, res, _next) {
  if (err.status && err.errors) {
    const status = err.status;
    const code =
      status === 404
        ? 'NOT_FOUND'
        : status === 400
          ? 'BAD_REQUEST'
          : 'VALIDATION_ERROR';
    const message =
      status === 404
        ? 'Route not found'
        : err.message || 'Request validation failed';
    const body = {
      error: {
        code,
        message,
        details: err.errors?.map((e) => ({
          path: e.path,
          message: e.message,
        })),
      },
    };
    return res.status(status).json(body);
  }

  if (err.status && err.code) {
    return sendError(res, err.code, err.message, err.status);
  }

  console.error(err);
  return sendError(res, 'INTERNAL_ERROR', 'Internal server error', 500);
}

module.exports = errorHandler;
