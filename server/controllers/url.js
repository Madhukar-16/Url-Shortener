const { nanoid } = require("nanoid");
const URL = require("../models/url");
const ApiError = require("../middleware/ApiError");

// Node's global URL constructor is shadowed by our imported URL model above,
// so alias it explicitly to avoid confusing the two.
const URL_CTOR = global.URL;

function isValidHttpUrl(value) {
  try {
    const parsed = new URL_CTOR(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

async function handleGenerateShortURL(req, res) {
  const body = req.body;

  if (!body.url || typeof body.url !== "string") {
    throw new ApiError(400, "url is required");
  }

  if (!isValidHttpUrl(body.url)) {
    throw new ApiError(400, "url must be a valid http(s) URL");
  }

  // Retry on the (rare) chance of a shortId collision instead of 500ing.
  let shortID;
  for (let attempts = 0; attempts < 5; attempts++) {
    shortID = nanoid(8);
    const exists = await URL.exists({ shortId: shortID });
    if (!exists) break;
  }

  const doc = await URL.create({
    shortId: shortID,
    redirectURL: body.url,
    owner: req.user?.id, // present only if a valid JWT came through optionalAuth; guests get no owner
    visitHistory: [],
  });

  // Falls back to the actual request host if BASE_URL isn't set on Render —
  // otherwise a missing env var silently produces "undefined/url/xxx" links.
  // Relies on `trust proxy` being set so req.protocol reflects the original
  // https:// scheme rather than the internal http hop from Render's proxy.
  const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get("host")}`;

  return res.status(201).json({
    id: shortID,
    shortUrl: `${baseUrl}/url/${shortID}`,
    originalUrl: doc.redirectURL,
  });
}

async function handleGetURL(req, res) {
  const { shortId } = req.params;

  const entry = await URL.findOneAndUpdate(
    { shortId },
    { $push: { visitHistory: { timestamp: Date.now() } } }
  );

  if (!entry) {
    throw new ApiError(404, "Short URL not found");
  }

  res.redirect(entry.redirectURL);
}

async function handleGetAnalytics(req, res) {
  // fixed: route now consistently uses ":shortId" (was ":shortsId" vs req.params.shortId mismatch)
  const { shortId } = req.params;

  const result = await URL.findOne({ shortId });

  if (!result) {
    throw new ApiError(404, "Short URL not found");
  }

  // req.user is guaranteed by requireAuth on this route. A link with no
  // owner is a guest link and can't belong to anyone's account; a link
  // owned by someone else is off-limits too.
  if (!result.owner || result.owner.toString() !== req.user.id) {
    throw new ApiError(403, "You do not have permission to view analytics for this link");
  }

  return res.json({
    totalClick: result.visitHistory.length,
    analytics: result.visitHistory,
  });
}

async function handleGetAllUrls(req, res) {
  // requireAuth guarantees req.user.id here — never fall back to an
  // unfiltered query, or every user would see every link in the database.
  const urls = await URL.find({ owner: req.user.id }).sort({ createdAt: -1 });
  return res.json({ urls });
}

async function handleDeleteUrl(req, res) {
  const { shortId } = req.params;
  const entry = await URL.findOne({ shortId });

  if (!entry) {
    throw new ApiError(404, "Short URL not found");
  }

  // req.user is guaranteed by requireAuth. Only the owning account may
  // delete a link; ownerless (guest) links can't be deleted through this
  // authenticated endpoint at all.
  if (!entry.owner || entry.owner.toString() !== req.user.id) {
    throw new ApiError(403, "You do not have permission to delete this link");
  }

  await URL.deleteOne({ shortId });
  return res.status(204).send();
}

module.exports = {
  handleGenerateShortURL,
  handleGetURL,
  handleGetAnalytics,
  handleGetAllUrls,
  handleDeleteUrl,
};
