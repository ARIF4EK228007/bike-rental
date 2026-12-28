module.exports = (sequelize, T) => sequelize.define("rental", {
  rental_id: { type: T.INTEGER, allowNull: false, primaryKey: true, autoIncrement: true },
  bike_id: { type: T.INTEGER, allowNull: false },
  client_id: { type: T.INTEGER, allowNull: false },
  tariff_id: { type: T.INTEGER, allowNull: false },
  issued_at: { type: T.DATE, allowNull: false },
  returned_at: { type: T.DATE, allowNull: true }
}, {
  tableName: "rental", timestamps: false
});
