const sequelize = require("../db");
const { DataTypes } = require("sequelize");

const Computer = sequelize.define(
  "Computer",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    photoUrl: { type: DataTypes.STRING },
    year: { type: DataTypes.INTEGER },
    color: { type: DataTypes.STRING },
    about: { type: DataTypes.TEXT },
    serialNumber: { type: DataTypes.STRING, unique: true, allowNull: false },
    qrCodeJsonData: { type: DataTypes.JSON, allowNull: false },
  },
);
module.exports = { Computer };