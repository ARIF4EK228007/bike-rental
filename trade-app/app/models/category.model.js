module.exports = (sequelize, T) => sequelize.define("category", {
  category_id: { type: T.INTEGER, allowNull: false, primaryKey: true, autoIncrement: true },
  name: { type: T.STRING(80), allowNull: false, unique: true }
}, {
  tableName: "category", timestamps: false
});
