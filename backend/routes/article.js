const express = require("express");
const multer = require("multer");
const { Article } = require("../models");

const router = express.Router();

// Konfigurasi multer (simpan di /uploads)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// GET semua artikel
router.get("/", async (req, res) => {
  try {
    const articles = await Article.findAll();
    res.json(articles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST buat artikel baru + upload gambar
router.post("/", upload.single("gambar"), async (req, res) => {
  try {
    const { title, content } = req.body;
    const gambar = req.file ? `/uploads/${req.file.filename}` : null;

    const newArticle = await Article.create({ title, content, gambar });
    res.json(newArticle);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
