module.exports = (sequelize, T) => sequelize.define("payment", {
  rental_id: { type: T.INTEGER, allowNull: false, primaryKey: true },
  amount: { type: T.DECIMAL(10, 2), allowNull: false },
  paid_at: { type: T.DATE, allowNull: false },
  method: { type: T.STRING(8), allowNull: false }
}, {
  tableName: "payment", timestamps: false
});
