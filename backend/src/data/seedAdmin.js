const bcrypt = require("bcryptjs");
const db = require("../config/db");

const seedAdmin = async () => {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) return;

  const existing = await db.query("SELECT id FROM users WHERE email = $1", [email.toLowerCase()]);
  if (existing.rowCount > 0) return;

  const roleResult = await db.query("SELECT id FROM roles WHERE name = 'admin' LIMIT 1");
  if (roleResult.rowCount === 0) return;

  const hash = await bcrypt.hash(password, 12);
  await db.query(
    "INSERT INTO users (email, password_hash, role_id) VALUES ($1, $2, $3)",
    [email.toLowerCase(), hash, roleResult.rows[0].id]
  );

  console.log(`[seed] Admin user created: ${email}`);
};

module.exports = { seedAdmin };
