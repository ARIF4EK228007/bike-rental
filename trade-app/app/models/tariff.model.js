module.exports = (sequelize, T) => sequelize.define("tariff", {
  tariff_id: { type: T.INTEGER, allowNull: false, primaryKey: true, autoIncrement: true },
  name: { type: T.STRING(80), allowNull: false },
  valid_from: { type: T.DATE, allowNull: false },
  valid_to: { type: T.DATE, allowNull: true },
  hour_rate: { type: T.DECIMAL(10, 2), allowNull: false }
}, {
  tableName: "tariff", timestamps: false,
  indexes: [{ unique: true, fields: ["name", "valid_from"] }]
});
