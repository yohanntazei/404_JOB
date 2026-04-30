const { Pool } = require("pg");
const { env } = require("./env");

const pool = new Pool(env.db);

const query = (text, params) => {
  return pool.query(text, params);
};

const closePool = () => {
  return pool.end();
};

module.exports = {
  query,
  closePool,
  pool,
};
