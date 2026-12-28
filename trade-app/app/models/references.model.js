module.exports = (db) => {
  // Both directions share one physical foreign key.
  function link(parent, child, column, one = false) {
    const options = {
      foreignKey: { name: column, allowNull: false },
      onDelete: "RESTRICT", onUpdate: "CASCADE"
    };
    if (one) parent.hasOne(child, options);
    else parent.hasMany(child, options);
    child.belongsTo(parent, options);
  }
  link(db.category, db.bike, "category_id");
};
