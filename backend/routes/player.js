import express from "express";

const router = express.Router();

/* ADD PLAYER */
router.post("/add", (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Player name required" });
  }

  res.json({
    message: "Player added successfully",
    player: { name }
  });
});

export default router;
