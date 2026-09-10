require("dotenv").config();

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);


const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const { connectMongoDb } = require("./config/connect");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const urlRoute = require("./routes/url");
const userRoute = require("./routes/user");

const app = express();
const PORT = process.env.PORT || 8002;

// Render sits behind a reverse proxy/load balancer. Without this, Express
// can't correctly see the real client IP or protocol (req.ip / req.protocol),
// which breaks rate limiting (express-rate-limit throws on unexpected
// X-Forwarded-For headers when trust proxy isn't set) and would make any
// req.protocol-based logic think every request is plain HTTP.
app.set("trust proxy", 1);

connectMongoDb(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });

// --- Middleware ---
// CLIENT_ORIGIN can be a single URL or a comma-separated list, so both your
// production Vercel domain and preview deployments (which get a new URL per
// deploy) can be allowed without editing code. A hardcoded single preview
// URL here would break the very next time Vercel deploys.
const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Requests with no Origin header (curl, server-to-server calls, Render
      // health checks) aren't subject to CORS — let them through.
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS: origin "${origin}" is not allowed`));
    },
    credentials: true,
  })
);

app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));
app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: false, limit: "100kb" }));

app.use("/url", urlRoute);
app.use("/user", userRoute);

// Root route
app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "QuickLink API is running 🚀",
  });
});

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// --- Error handling (must be last) ---
app.use(notFound);
app.use(errorHandler);

// Listen on Render port
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server started on port ${PORT}`);
});