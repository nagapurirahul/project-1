import mongoose from "mongoose";

const matchSchema = new mongoose.Schema(
  {
    teamA: Array,
    teamB: Array,
    score: Object,
    winner: String,
  },
  { timestamps: true }
);

export default mongoose.model("Match", matchSchema);
