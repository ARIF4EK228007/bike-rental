module.exports = (sequelize, types) => sequelize.define("tutorial", {
  title: { type: types.STRING, allowNull: false },
  description: types.STRING,
  published: { type: types.BOOLEAN, defaultValue: false }
});
