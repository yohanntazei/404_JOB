const db = require("../config/db");

const mapUser = (row) => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    email: row.email,
    firstName: row.first_name,
    lastName: row.last_name,
    birthDate: row.birth_date,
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
    users.first_name,
    users.last_name,
    users.birth_date,
    users.password_hash,
    users.role_id,
    roles.name AS role_name,
    users.refresh_token_hash,
    users.created_at,
    users.updated_at
  FROM users
  JOIN roles ON roles.id = users.role_id
`;

const create = async ({ email, passwordHash, roleId, firstName = null, lastName = null }) => {
  const result = await db.query(
    `
      INSERT INTO users (email, password_hash, role_id, first_name, last_name)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id
    `,
    [email.toLowerCase(), passwordHash, roleId, firstName, lastName]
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

const updateProfile = async (id, { email, firstName, lastName, birthDate }) => {
  const result = await db.query(
    `
      UPDATE users
      SET email = $2,
          first_name = $3,
          last_name = $4,
          birth_date = $5,
          updated_at = NOW()
      WHERE id = $1
      RETURNING id
    `,
    [id, email.toLowerCase(), firstName, lastName, birthDate]
  );

  if (result.rowCount === 0) return null;
  return findById(id);
};

const updatePasswordHash = async (id, passwordHash) => {
  const result = await db.query(
    `
      UPDATE users
      SET password_hash = $2,
          refresh_token_hash = NULL,
          updated_at = NOW()
      WHERE id = $1
      RETURNING id
    `,
    [id, passwordHash]
  );

  if (result.rowCount === 0) return null;
  return findById(id);
};

const deleteById = async (id) => {
  const result = await db.query("DELETE FROM users WHERE id = $1", [id]);
  return result.rowCount > 0;
};

module.exports = {
  create,
  findByEmail,
  findById,
  findAll,
  updateRole,
  updateProfile,
  updatePasswordHash,
  deleteById,
  updateRefreshTokenHash,
  clearRefreshTokenHash,
};
