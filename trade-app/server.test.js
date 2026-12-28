const { test } = require("node:test");
const assert = require("node:assert/strict");
const base = process.env.TEST_URL || "http://127.0.0.1:6868";
test("Express responds", async () => {
  const res = await fetch(base);
  assert.equal(res.status, 200);
  assert.match((await res.json()).message, /bike-rental/);
});
test("Sequelize reads PostgreSQL", async () => {
  const res = await fetch(base + "/health");
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.status, "ok");
  assert.ok(Number.isInteger(body.tutorials));
});
