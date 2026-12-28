const { Sequelize, DataTypes } = require("sequelize");
const config = require("../config/db.config");
const sequelize = new Sequelize(config.DB, config.USER, config.PASSWORD, {
  host: config.HOST, port: config.port, dialect: config.dialect,
  pool: config.pool, logging: false
});
const db = { sequelize };
db.category = require("./category.model")(sequelize, DataTypes);
db.bike = require("./bike.model")(sequelize, DataTypes);
db.client = require("./client.model")(sequelize, DataTypes);
db.tariff = require("./tariff.model")(sequelize, DataTypes);
db.rental = require("./rental.model")(sequelize, DataTypes);
db.payment = require("./payment.model")(sequelize, DataTypes);
require("./references.model")(db);
db.goodsGroup = require("./goodsgroup.model")(sequelize, DataTypes);
module.exports = db;

