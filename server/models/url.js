const mongoose = require("mongoose");

const urlSchema = new mongoose.Schema(
  {
    shortId: {
      type: String,
      required: true,
      unique: true,
      index: true, // explicit index since we query by shortId constantly
    },
    redirectURL: {
      type: String,
      required: true,
    },
    // Links now belong to a user so the dashboard/delete can be scoped per-account
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: false, // keep optional so anonymous shortening still works if you want that
    },
    visitHistory: [
      {
        timestamp: { type: Number },
      },
    ],
  },
  { timestamps: true }
);

const URL = mongoose.model("url", urlSchema);

module.exports = URL;
