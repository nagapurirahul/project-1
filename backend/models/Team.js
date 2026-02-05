const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema({
  name: String,
  captain: String,
  players: [String]
});

module.exports = mongoose.model("Team", teamSchema);
