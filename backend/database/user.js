const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    auth0Id: {
      type: String,
      required: true,
      unique: true, // e.g. "google-oauth2|1234567890"
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    username: {
      type: String,
    }
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

module.exports = User;
