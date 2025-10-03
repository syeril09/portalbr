const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.DB_NAME,   // nama DB
  process.env.DB_USER,   // username
  process.env.DB_PASS,   // password
  {
    host: process.env.DB_HOST || "localhost",
    dialect: "mysql",
    logging: false, // biar log SQL gak kebanyakan
  }
);

module.exports = sequelize;
