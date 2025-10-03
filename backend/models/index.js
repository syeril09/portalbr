const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("mydb_dev", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

module.exports = { sequelize };
