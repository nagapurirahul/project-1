const express = require("express");
const router = express.Router();

/* Dummy users (for testing) */
const users = [];


/* ================= REGISTER ================= */
router.post("/register", (req, res) => {
  const { name, email, password, role } = req.body;

  const exists = users.find(u => u.email === email);
  if (exists) return res.status(400).json({ msg: "User exists" });

  users.push({ name, email, password, role });

  res.json({ msg: "Registered successfully" });
});


/* ================= LOGIN ================= */
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user)
    return res.status(401).json({ msg: "Invalid credentials" });

  res.json({ role: user.role });
});


module.exports = router;
