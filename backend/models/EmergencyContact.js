const { DataTypes } = require('sequelize');
const sequelize = require('../database');

module.exports = sequelize.define('EmergencyContact', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  memberId: { type: DataTypes.INTEGER },
  name: { type: DataTypes.STRING },
  phone: { type: DataTypes.STRING },
  relationship: { type: DataTypes.STRING }
}, { tableName: 'emergency_contacts' });