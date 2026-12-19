const { DataTypes } = require('sequelize');
const sequelize = require('../database');

module.exports = sequelize.define('SupplyItem', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  quantity: { type: DataTypes.INTEGER, defaultValue: 0 },
  unit: { type: DataTypes.STRING },
  threshold: { type: DataTypes.INTEGER, defaultValue: 2 },
  alertSent: { type: DataTypes.BOOLEAN, defaultValue: false }
}, { tableName: 'supply_items' });