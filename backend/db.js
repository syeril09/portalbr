const { Sequelize } = require('sequelize');

// Sesuaikan dengan database XAMPP kamu
const sequelize = new Sequelize('portal_berita', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false,
});

module.exports = sequelize;
