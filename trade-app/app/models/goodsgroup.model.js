module.exports = (sequelize, T) => sequelize.define("goodsGroup", {
  id: { type: T.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: T.STRING(80), allowNull: false, unique: true },
  description: T.TEXT,
  baseGoodsGroup: {
    type: T.INTEGER, references: { model: "goodsgroups", key: "id" },
    onDelete: "NO ACTION"
  }
}, { tableName: "goodsgroups", timestamps: false });
