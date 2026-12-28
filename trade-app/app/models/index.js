const { Sequelize, DataTypes } = require("sequelize");
const config = require("../config/db.config");
const sequelize = new Sequelize(config.DB, config.USER, config.PASSWORD, {
  host: config.HOST, port: config.port, dialect: config.dialect,
  pool: config.pool, logging: false
});
const tutorials = require("./tutorial.model")(sequelize, DataTypes);
module.exports = { sequelize, tutorials };
