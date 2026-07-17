import express from "express";
import Team from "../models/Team.js";

const router = express.Router();

/* CREATE TEAM */
router.post("/", async (req, res) => {
  try {
    const team = await Team.create({ name: req.body.name });
    res.json(team);
  } catch {
    res.status(500).json({ message: "Error creating team" });
  }
});

/* GET TEAMS */
router.get("/", async (req, res) => {
  const teams = await Team.find();
  res.json(teams);
});

/* ADD PLAYER (LIMIT 11) */
router.post("/:teamId/player", async (req, res) => {
  const team = await Team.findById(req.params.teamId);
  if (!team) return res.status(404).json({ message: "Team not found" });

  if (team.players.length >= 11)
    return res.status(400).json({ message: "Only 11 players allowed" });

  team.players.push({ name: req.body.playerName });
  await team.save();
  res.json(team);
});

/* REORDER PLAYERS */
router.put("/:teamId/reorder", async (req, res) => {
  const team = await Team.findById(req.params.teamId);
  team.players = req.body.players;
  await team.save();
  res.json(team);
});

/* SET CAPTAIN */
router.put("/:teamId/captain/:playerId", async (req, res) => {
  const team = await Team.findById(req.params.teamId);
  team.players.forEach(p => {
    p.isCaptain = p._id.toString() === req.params.playerId;
  });
  await team.save();
  res.json(team);
});

/* SET VICE CAPTAIN */
router.put("/:teamId/vice/:playerId", async (req, res) => {
  const team = await Team.findById(req.params.teamId);
  team.players.forEach(p => {
    p.isViceCaptain = p._id.toString() === req.params.playerId;
  });
  await team.save();
  res.json(team);
});

export default router;
