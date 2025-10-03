"use strict";

module.exports = (sequelize, DataTypes) => {
  const Daftar = sequelize.define(
    "Daftar",
    {
      judul: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      isi: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      kategori: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM("publis", "draf"),
        defaultValue: "draf",
      },
    },
    {
      tableName: "daftar",
      timestamps: true,
    }
  );

  return Daftar;
};
