const express = require("express");
const rateLimit = require("express-rate-limit");
const router = express.Router();
const asyncHandler = require("../middleware/asyncHandler");
const requireAuth = require("../middleware/auth");
const { optionalAuth } = requireAuth;

const {
  handleGenerateShortURL,
  handleGetURL,
  handleGetAnalytics,
  handleGetAllUrls,
  handleDeleteUrl,
} = require("../controllers/url");

// Scoped to link creation only — this used to be applied to the whole /url
// router in index.js, which meant every redirect click and analytics/list
// call shared the same 100-req/15min budget as link creation. A single
// popular short link getting real traffic would start 429ing legitimate
// visitors. Creation is the actual abuse vector, so only it is limited.
const shortenLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests, please try again later" },
});

// Dashboard list: must be logged in, and only ever returns that user's own
// links. Never falls back to returning every URL in the database.
router.get("/", requireAuth, asyncHandler(handleGetAllUrls));
// Creation stays open to guests (optionalAuth), but records ownership when
// a valid token is present so logged-in users' links belong to them.
router.post("/", shortenLimiter, optionalAuth, asyncHandler(handleGenerateShortURL));
// Analytics for a link are only visible to the link's owner.
// fixed: was "/analytics/:shortsId" (didn't match controller's req.params.shortId)
router.get("/analytics/:shortId", requireAuth, asyncHandler(handleGetAnalytics));
router.delete("/:shortId", requireAuth, asyncHandler(handleDeleteUrl));
// Keep the redirect route LAST — otherwise "/analytics" would be swallowed as a :shortId
router.get("/:shortId", asyncHandler(handleGetURL));

module.exports = router;
