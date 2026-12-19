const { Sequelize } = require('sequelize');
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './roommate.sqlite',
  logging: false
});
module.exports = sequelize;