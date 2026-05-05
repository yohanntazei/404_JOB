const db = require("../config/db");

const mapRole = (row) => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    name: row.name,
  };
};

const findByName = async (name) => {
  const result = await db.query(
    `
      SELECT id, name
      FROM roles
      WHERE name = $1
      LIMIT 1
    `,
    [name]
  );

  return mapRole(result.rows[0]);
};

const findDefaultUserRole = () => {
  return findByName("user");
};

const findCompanyRole = () => {
  return findByName("company");
};

module.exports = {
  findByName,
  findDefaultUserRole,
  findCompanyRole,
};
