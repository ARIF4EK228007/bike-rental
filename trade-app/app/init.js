const fs = require('node:fs');
const path = require('node:path');
const { sequelize } = require('./models');

module.exports = async function initialize() {
  await sequelize.transaction(async transaction => {
    const query = sql => sequelize.query(sql, { transaction });
    await query('SELECT pg_advisory_xact_lock(101012)');
    await sequelize.sync({ transaction });
    const [rows] = await query(
      "SELECT 1 FROM pg_constraint WHERE conrelid='public.rental'::regclass AND conname='rental_no_overlap'"
    );
    if (!rows.length) {
      await query(fs.readFileSync(path.join(__dirname, 'rules.sql'), 'utf8'));
    }
  });
};
