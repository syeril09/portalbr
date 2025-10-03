const { Article } = require('../models');

module.exports = {
  async getAll(req, res) {
    try {
      const articles = await Article.findAll();
      res.json(articles);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getById(req, res) {
    try {
      const article = await Article.findByPk(req.params.id);
      if (!article) return res.status(404).json({ error: 'Artikel tidak ditemukan' });
      res.json(article);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async create(req, res) {
    try {
      const { title, content, kategori, jurusan, gambar } = req.body;
      const article = await Article.create({ title, content, kategori, jurusan, gambar });
      res.status(201).json(article);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async update(req, res) {
    try {
      const { title, content, kategori, jurusan, gambar } = req.body;
      const article = await Article.findByPk(req.params.id);
      if (!article) return res.status(404).json({ error: 'Artikel tidak ditemukan' });

      await article.update({ title, content, kategori, jurusan, gambar });
      res.json(article);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async delete(req, res) {
    try {
      const article = await Article.findByPk(req.params.id);
      if (!article) return res.status(404).json({ error: 'Artikel tidak ditemukan' });

      await article.destroy();
      res.json({ message: 'Artikel berhasil dihapus' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};
