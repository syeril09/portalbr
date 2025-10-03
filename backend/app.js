const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");
require("dotenv").config();

const { sequelize } = require("./models");
const Article = require("./models/article");
const User = require("./models/user");

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ✅ Static untuk akses gambar upload-an
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ ROUTES

// Root test
app.get("/", (req, res) => {
  res.json({ message: "Backend API Berita sudah jalan 🚀" });
});

// Get all articles
app.get("/articles", async (req, res) => {
  try {
    const articles = await Article.findAll();
    res.json(articles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Tambah article
app.post("/articles", async (req, res) => {
  try {
    const article = await Article.create(req.body);
    res.status(201).json(article);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Hapus article
app.delete("/articles/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await Article.destroy({ where: { id } });
    if (!deleted) return res.status(404).json({ error: "Artikel tidak ditemukan" });
    res.json({ message: "Artikel berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all users
app.get("/users", async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Tambah user
app.post("/users", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ Sync database lalu run server
sequelize
  .authenticate()
  .then(() => {
    console.log("✅ Database connected...");
    return sequelize.sync();
  })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Database connection error:", err);
  });
