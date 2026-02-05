const mongoose = require("mongoose");

module.exports = mongoose.model("Comment", {
  user: String,
  message: String,
  likes: { type: Number, default: 0 }
});
