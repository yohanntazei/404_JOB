const app = require("./src/app");
const { env } = require("./src/config/env");
const { closePool } = require("./src/config/db");
const { seedAdmin } = require("./src/data/seedAdmin");

seedAdmin().catch((err) => console.warn("[seed] Admin seed failed:", err.message));

const server = app.listen(env.port, () => {
  console.log(`Backend API listening on port ${env.port}`);
});

const shutdown = async () => {
  server.close(async () => {
    await closePool();
    process.exit(0);
  });
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
