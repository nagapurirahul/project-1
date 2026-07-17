import express from "express";
import Match from "../models/Match.js";

const router = express.Router();

/* ================= SAVE MATCH ================= */
router.post("/save", async (req, res) => {
  try {
    const match = await Match.create(req.body);
    res.json(match);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ================= MATCH HISTORY ================= */
/* IMPORTANT: Keep this BEFORE :id route */
router.get("/history", async (req, res) => {
  try {
    const matches = await Match.find().sort({ createdAt: -1 });
    res.json(matches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ================= GET MATCH BY ID ================= */
router.get("/:id", async (req, res) => {
  try {
    const match = await Match.findById(req.params.id);

    if (!match) {
      return res.status(404).json({ message: "Match not found" });
    }

    res.json(match);
  } catch (error) {
    res.status(400).json({ message: "Invalid Match ID" });
  }
});

export default router;
