const { DataTypes } = require('sequelize');
const sequelize = require('../database');

module.exports = sequelize.define('RoutineTask', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  routineId: { type: DataTypes.INTEGER, allowNull: false },
  assignee: { type: DataTypes.INTEGER },
  dueAt: { type: DataTypes.DATE },
  status: { type: DataTypes.STRING, defaultValue: 'pending' }
}, { tableName: 'routine_tasks' });