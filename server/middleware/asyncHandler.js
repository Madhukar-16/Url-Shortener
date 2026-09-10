// Wraps an async route/controller so any thrown/rejected error
// is forwarded to Express's error-handling middleware instead of
// crashing the process or leaking a raw stack trace to the client.
function asyncHandler(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

module.exports = asyncHandler;
