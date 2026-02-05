const mongoose = require("mongoose");

const matchSchema = new mongoose.Schema({
  teamA: String,
  teamB: String,

  runs: Number,
  wickets: Number,
  overs: Number,

  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Match", matchSchema);
