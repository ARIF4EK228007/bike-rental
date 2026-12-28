require("dotenv").config({ quiet: true });
const assert = require("node:assert/strict");
const db = require("./models");
const { sequelize } = db;

async function run() {
  const transaction = await sequelize.transaction();
  const opts = { transaction };
  const add = (model, fields) => model.create(fields, opts);
  async function rejects(code, query, label) {
    await assert.rejects(
      sequelize.transaction(opts, t => sequelize.query(query, { transaction: t })),
      err => err.original?.code === code
    );
    console.log("PASS", code, label);
  }
  try {
    const id = 2100010012;
    const key = { rental_id: id };
    await add(db.category, {category_id:id, name:"Test city 10"});
    await add(db.bike, {bike_id:id, asset_no:"TEST-10", category_id:id, model:"City", is_ok:true});
    await add(db.client, {client_id:id, full_name:"Test client", phone:"+70000000000"});
    await add(db.tariff, {tariff_id:id, name:"Test rate", valid_from:"2026-01-01T00:00Z", hour_rate:200});
    const rental = await add(db.rental, {...key, bike_id:id, client_id:id, tariff_id:id, issued_at:"2026-05-01T10:15Z"});
    assert.equal(await rental.getPayment(opts), null);
    await rejects("23503", "UPDATE bike SET category_id=-1 WHERE bike_id="+id, "unknown category");
    await rejects("23503", "DELETE FROM client WHERE client_id="+id, "client in use");
    await rejects("23P01", "INSERT INTO rental (rental_id,bike_id,client_id,tariff_id,issued_at,returned_at) SELECT rental_id+1,bike_id,client_id,tariff_id,issued_at,returned_at FROM rental WHERE rental_id="+id, "overlapping rental");
    await rental.update({ returned_at:"2026-05-01T12:05Z" },opts);
    await add(db.payment, {...key, amount:400, paid_at:"2026-05-01T12:06Z", method:"card"});
    const row = await db.rental.findByPk(id, {...opts, include:[db.client,db.tariff,db.payment,{model:db.bike,include:[db.category]}]});
    assert.equal(row.bike.category.name,"Test city 10");
    assert.equal(row.client.client_id,id);
    assert.equal(row.tariff.hour_rate,"200.00");
    assert.equal(row.payment.amount,"400.00");
    console.log("PASS 5 associations:", row.bike.asset_no, row.tariff.hour_rate, row.payment.amount);
    await rejects("23505","INSERT INTO payment SELECT * FROM payment WHERE rental_id="+id,"duplicate payment");
  } finally {
    await transaction.rollback();
    console.log("ROLLBACK");
  }
}
run().catch(e => {console.error(e.message);process.exitCode=1;}).finally(()=>sequelize.close());

