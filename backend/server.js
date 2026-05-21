const app = require("./src/app");
const { env } = require("./src/config/env");
const { closePool } = require("./src/config/db");
const { seedAdmin } = require("./src/data/seedAdmin");
const { loadModel } = require("./src/data/ai/recommender");

seedAdmin().catch((err) => console.warn("[seed] Admin seed failed:", err.message));

const server = app.listen(env.port, () => {
  console.log(`Backend API listening on port ${env.port}`);
  loadModel().catch((err) => console.warn("[AI] Model preload failed:", err.message));
});

const shutdown = async () => {
  server.close(async () => {
    await closePool();
    process.exit(0);
  });
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
