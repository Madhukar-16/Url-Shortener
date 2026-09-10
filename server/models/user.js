const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      // bcrypt hash, never the raw password
      type: String,
      required: true,
    },
  },
  { timestamps: true } // fixed: was "Timestamps" (capital T), which Mongoose silently ignored
);

const User = mongoose.model("user", userSchema);
module.exports = User;
