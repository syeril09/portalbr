const express = require("express");
const User = require("../models/user");

const router = express.Router();

// GET semua user
router.get("/", async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST tambah user
router.post("/", async (req, res) => {
  try {
    const { username, password, email } = req.body;
    if (!username || !password || !email) {
      return res.status(400).json({ error: "Semua field wajib diisi" });
    }

    const newUser = await User.create({ username, password, email });
    res.json(newUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
