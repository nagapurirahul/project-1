const router = require("express").Router();

// In-memory comments (free version)
// Later you can move to MongoDB
let comments = [];

/*
POST /api/comments
add comment
*/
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

/*
GET /api/comments
get all comments
*/
router.get("/", (req, res) => {
  res.json(comments);
});

module.exports = router;
