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
  link(db.bike, db.rental, "bike_id");
  link(db.client, db.rental, "client_id");
  link(db.tariff, db.rental, "tariff_id");
  link(db.rental, db.payment, "rental_id", true);
};
