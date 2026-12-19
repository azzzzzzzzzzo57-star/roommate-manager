const { DataTypes } = require('sequelize');
const sequelize = require('../database');

module.exports = sequelize.define('Incident', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  reportedBy: { type: DataTypes.INTEGER, allowNull: false },
  type: { type: DataTypes.STRING, defaultValue: 'incident' }, // incident or sos
  room: { type: DataTypes.STRING },
  description: { type: DataTypes.TEXT },
  status: { type: DataTypes.STRING, defaultValue: 'open' },
  response: { type: DataTypes.TEXT },
  reportedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, { tableName: 'incidents' });