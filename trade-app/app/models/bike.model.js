module.exports = (sequelize, T) => sequelize.define("bike", {
  bike_id: { type: T.INTEGER, allowNull: false, primaryKey: true, autoIncrement: true },
  asset_no: { type: T.STRING(24), allowNull: false, unique: true },
  category_id: { type: T.INTEGER, allowNull: false },
  model: { type: T.STRING(80), allowNull: false },
  is_ok: { type: T.BOOLEAN, allowNull: false }
}, {
  tableName: "bike", timestamps: false
});
