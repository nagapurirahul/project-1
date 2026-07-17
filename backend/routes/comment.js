import express from "express";
const router = express.Router();

let comments = [];

/* POST comment */
router.post("/", (req, res) => {
  const { user, message } = req.body;

  const comment = {
    id: Date.now(),
    user,
    message,
    time: new Date()
  };

  comments.push(comment);

  res.json(comments);
});

/* GET comments */
router.get("/", (req, res) => {
  res.json(comments);
});

export default router;
