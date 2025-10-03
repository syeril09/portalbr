const { Daftar } = require("../models");

exports.getAll = async (req, res) => {
  try {
    const data = await Daftar.findAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { judul, isi, kategori, status } = req.body;
    const data = await Daftar.create({ judul, isi, kategori, status });
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
