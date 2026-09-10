const jwt = require("jsonwebtoken");
const ApiError = require("./ApiError");

function extractToken(req) {
  const header = req.headers.authorization || "";
  return header.startsWith("Bearer ") ? header.slice(7) : req.cookies?.token;
}

// Verifies the JWT and always attaches req.user. Use on routes that must
// only ever be usable by a logged-in user (dashboard list, delete, analytics).
function requireAuth(req, res, next) {
  const token = extractToken(req);

  if (!token) {
    return next(new ApiError(401, "Authentication required"));
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.id, email: payload.email };
    next();
  } catch (err) {
    next(new ApiError(401, "Invalid or expired token"));
  }
}

// Attaches req.user when a valid token is present, but never blocks the
// request when it isn't. Used for routes guests must still be able to hit
// (e.g. creating a short URL) where we still want to record ownership for
// logged-in users when possible.
function optionalAuth(req, res, next) {
  const token = extractToken(req);

  if (!token) {
    return next();
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.id, email: payload.email };
  } catch (err) {
    // Invalid/expired token on an optional-auth route: fall back to
    // treating the request as a guest instead of rejecting it.
  }
  next();
}

module.exports = requireAuth;
module.exports.requireAuth = requireAuth;
module.exports.optionalAuth = optionalAuth;
