const mongoose = require("mongoose");

async function connectMongoDb(uri) {
  // Mongoose's default server selection timeout is 30s — on a bad/expired
  // MONGO_URI or a network hiccup that means Render's boot health check can
  // time out before you get any error in the logs. 10s fails fast and loud.
  return mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
}

module.exports = { connectMongoDb };
