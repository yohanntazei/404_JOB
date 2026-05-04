const { collectAll } = require("../src/data/collectors/welovedevs.collector");

process.env.WLD_API_KEY = "test-key";

console.log("[TEST] Collector loaded successfully");
console.log("[TEST] To fully test, set WLD_API_KEY in your .env and run collectAll()");