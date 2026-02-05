const router = require("express").Router();
const Match = require("../models/Match");

router.post("/", async (req, res) => {
  const match = await Match.create(req.body);
  res.json(match);
});

router.get("/", async (req, res) => {
  const matches = await Match.find().sort({ date: -1 });
  res.json(matches);
});

module.exports = router;
