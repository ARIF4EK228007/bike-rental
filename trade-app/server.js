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
const port = Number(process.env.NODE_DOCKER_PORT || 8080);
require("./app/init")().then(() => {
  console.log("Synced db.");
  app.listen(port, process.env.LISTEN_HOST || "0.0.0.0", () => console.log("Listening on", port));
}).catch(err => {
  console.error("Database sync failed:", err.message);
  process.exit(1);
});

