require("dotenv").config({ quiet: true });
const express = require("express");
const cors = require("cors");
const db = require("./app/models");
const app = express();
app.use(cors({ origin: "http://localhost:8081" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => res.json({ message: "Welcome to bike-rental application." }));
app.get("/health", async (req, res) => {
  try {
    const count = await db.bike.count();
    res.json({ status: "ok", database: "PostgreSQL", bikes: count });
  } catch {
    res.status(503).json({ status: "database unavailable" });
  }
});
app.use("/api/goodsgroups", require("./app/routes/goodsgroup.routes"));
app.use("/api/categories", require("./app/routes/category.routes"));
app.use("/api/bikes", require("./app/routes/bike.routes"));
app.use("/api/clients", require("./app/routes/client.routes"));
app.use("/api/tariffs", require("./app/routes/tariff.routes"));
app.use("/api/rentals", require("./app/routes/rental.routes"));
app.use("/api/payments", require("./app/routes/payment.routes"));
app.use((err, req, res, next) => {
  const code = err.parent?.code || "";
  if (code.startsWith("23") || code === "P0001") {
    return res.status(409).json({ message: "Database constraint conflict" });
  }
  if (err.status === 400 || code.startsWith("22") || err.name === "SequelizeValidationError") {
    return res.status(400).json({ message: err.status === 400 && !err.type ? err.message : "Invalid data" });
  }
  console.error(err.name, code);
  res.status(500).json({ message: "Server error" });
});
const port = Number(process.env.NODE_DOCKER_PORT || 8080);
require("./app/init")().then(() => {
  console.log("Synced db.");
  app.listen(port, process.env.LISTEN_HOST || "0.0.0.0", () => console.log("Listening on", port));
}).catch(err => {
  console.error("Database sync failed:", err.message);
  process.exit(1);
});


