const ApiError = require("./ApiError");

function notFound(req, res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

// Must be registered LAST, after all routes.
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  // err.status covers Express/body-parser's own errors (e.g. malformed JSON
  // in the request body, which sets `status`, not `statusCode`) — without
  // this fallback those were falling through to a generic 500.
  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || "Internal server error";

  // Mongoose duplicate key error (e.g. email or shortId already exists)
  if (err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyValue || {})[0] || "field";
    message = `That ${field} is already in use`;
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(", ");
  }

  // Always log server-side, regardless of environment — this is what shows
  // up in Render's log stream and is the main way you'll debug production
  // issues. The client only ever gets `message` above, never the stack.
  console.error(err);

  res.status(statusCode).json({
    error: message,
  });
}

module.exports = { notFound, errorHandler };
