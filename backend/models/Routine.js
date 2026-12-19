const { DataTypes } = require('sequelize');
const sequelize = require('../database');

module.exports = sequelize.define('Routine', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  taskName: { type: DataTypes.STRING, allowNull: false },
  frequency: { type: DataTypes.STRING, defaultValue: 'weekly' },
  dueTime: { type: DataTypes.STRING },
  rotationList: { type: DataTypes.JSON, defaultValue: [] }
}, { tableName: 'routines' });