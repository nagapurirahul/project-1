import mongoose from "mongoose";

const playerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  isCaptain: { type: Boolean, default: false },
  isViceCaptain: { type: Boolean, default: false }
});

const teamSchema = new mongoose.Schema({
  name: { type: String, required: true },
  players: [playerSchema]
});

export default mongoose.model("Team", teamSchema);
