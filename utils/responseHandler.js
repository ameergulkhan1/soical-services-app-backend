/**
 * @description Utility for standardizing API responses
 */

/**
 * @description Send success response
 * @param {Object} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {string} message - Success message
 * @param {Object} [data] - Optional data payload
 */
export const sendSuccess = (res, statusCode = 200, message, data = null) => {
  const response = {
    success: true,
    message
  };

  if (data) {
    response.data = data;
  }

  return res.status(statusCode).json(response);
};

/**
 * @description Send error response
 * @param {Object} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {string} message - Error message
 * @param {Object} [error] - Optional error details
 */
export const sendError = (res, statusCode = 500, message, error = null) => {
  const response = {
    success: false,
    message
  };

  if (error && process.env.NODE_ENV === "development") {
    response.error = error;
  }

  return res.status(statusCode).json(response);
};

/**
 * @description Send validation error response
 * @param {Object} res - Express response object
 * @param {Object} errors - Validation errors object
 */
export const sendValidationError = (res, errors) => {
  return sendError(
    res,
    400,
    "Validation failed",
    Object.values(errors).map(err => err.message)
  );
};

/**
 * @description Send authentication error response
 * @param {Object} res - Express response object
 * @param {string} message - Error message
 */
export const sendAuthError = (res, message = "Authentication failed") => {
  return sendError(res, 401, message);
};

/**
 * @description Send forbidden error response
 * @param {Object} res - Express response object
 * @param {string} message - Error message
 */
export const sendForbidden = (res, message = "Access denied") => {
  return sendError(res, 403, message);
};