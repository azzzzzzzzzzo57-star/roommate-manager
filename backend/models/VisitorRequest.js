const { DataTypes } = require('sequelize');
const sequelize = require('../database');

module.exports = sequelize.define('VisitorRequest', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  host: { type: DataTypes.INTEGER, allowNull: false },
  visitorName: { type: DataTypes.STRING, allowNull: false },
  date: { type: DataTypes.DATE },
  decision: { type: DataTypes.STRING, defaultValue: 'pending' },
  reason: { type: DataTypes.STRING }
}, { tableName: 'visitor_requests' });