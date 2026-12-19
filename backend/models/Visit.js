const { DataTypes } = require('sequelize');
const sequelize = require('../database');

module.exports = sequelize.define('Visit', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  requestId: { type: DataTypes.INTEGER },
  visitorName: { type: DataTypes.STRING },
  host: { type: DataTypes.INTEGER },
  arrivalTime: { type: DataTypes.DATE },
  departureTime: { type: DataTypes.DATE },
  status: { type: DataTypes.STRING, defaultValue: 'inside' }
}, { tableName: 'visits' });