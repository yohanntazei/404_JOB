const db = require("../config/db");

const mapUser = (row) => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    email: row.email,
    passwordHash: row.password_hash,
    roleId: row.role_id,
    role: row.role_name,
    refreshTokenHash: row.refresh_token_hash,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
};

const userSelect = `
  SELECT
    users.id,
    users.email,
    users.password_hash,
    users.role_id,
    roles.name AS role_name,
    users.refresh_token_hash,
    users.created_at,
    users.updated_at
  FROM users
  JOIN roles ON roles.id = users.role_id
`;

const create = async ({ email, passwordHash, roleId }) => {
  const result = await db.query(
    `
      INSERT INTO users (email, password_hash, role_id)
      VALUES ($1, $2, $3)
      RETURNING id, email, password_hash, role_id, refresh_token_hash, created_at, updated_at
    `,
    [email.toLowerCase(), passwordHash, roleId]
  );

  return findById(result.rows[0].id);
};

const findByEmail = async (email) => {
  const result = await db.query(
    `
      ${userSelect}
      WHERE users.email = $1
      LIMIT 1
    `,
    [email.toLowerCase()]
  );

  return mapUser(result.rows[0]);
};

const findById = async (id) => {
  const result = await db.query(
    `
      ${userSelect}
      WHERE users.id = $1
      LIMIT 1
    `,
    [id]
  );

  return mapUser(result.rows[0]);
};

const updateRefreshTokenHash = async (id, refreshTokenHash) => {
  const result = await db.query(
    `
      UPDATE users
      SET refresh_token_hash = $2,
          updated_at = NOW()
      WHERE id = $1
      RETURNING id
    `,
    [id, refreshTokenHash]
  );

  if (result.rowCount === 0) {
    return null;
  }

  return findById(id);
};

const clearRefreshTokenHash = async (id) => {
  return updateRefreshTokenHash(id, null);
};

const findAll = async () => {
  const result = await db.query(`${userSelect} ORDER BY users.created_at DESC`);
  return result.rows.map(mapUser);
};

const updateRole = async (id, roleId) => {
  const result = await db.query(
    `UPDATE users SET role_id = $2, updated_at = NOW() WHERE id = $1 RETURNING id`,
    [id, roleId]
  );
  if (result.rowCount === 0) return null;
  return findById(id);
};

module.exports = {
  create,
  findByEmail,
  findById,
  findAll,
  updateRole,
  updateRefreshTokenHash,
  clearRefreshTokenHash,
};
