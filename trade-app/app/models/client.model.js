module.exports = (sequelize, T) => sequelize.define("client", {
  client_id: { type: T.INTEGER, allowNull: false, primaryKey: true, autoIncrement: true },
  full_name: { type: T.STRING(80), allowNull: false },
  phone: { type: T.STRING(16), allowNull: false }
}, {
  tableName: "client", timestamps: false
});
