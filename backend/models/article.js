const { DataTypes } = require("sequelize");
const { sequelize } = require("./index");

const Article = sequelize.define("Article", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  author: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  kategori: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  jurusan: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  tanggal: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  gambar: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: "draft",
  },
}, {
  tableName: "articles", // sesuai dengan nama tabel di database
  timestamps: false,     // jangan generate createdAt/updatedAt
});

module.exports = Article;
