const express = require("express");
const Article = require("../models/article");

const router = express.Router();

// GET semua artikel
router.get("/", async (req, res) => {
  try {
    const articles = await Article.findAll();
    res.json(articles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST tambah artikel
router.post("/", async (req, res) => {
  try {
    const { title, content, kategori, jurusan, gambar } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: "Title dan Content wajib diisi" });
    }

    const newArticle = await Article.create({
      title,
      content,
      kategori,
      jurusan,
      gambar,
    });
    res.json(newArticle);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
