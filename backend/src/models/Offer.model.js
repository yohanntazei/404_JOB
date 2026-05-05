const db = require("../config/db");

const mapOffer = (row) => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    externalId: row.external_id,
    title: row.title,
    company: row.company,
    location: row.location,
    contractType: row.contract_type,
    salaryMin: row.salary_min,
    salaryMax: row.salary_max,
    source: row.source,
    url: row.url,
    description: row.description,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
};

const buildFilters = (filters) => {
  const where = [];
  const values = [];

  if (filters.search) {
    values.push(`%${filters.search}%`);
    where.push(`(title ILIKE $${values.length} OR company ILIKE $${values.length})`);
  }

  if (filters.location) {
    values.push(`%${filters.location}%`);
    where.push(`location ILIKE $${values.length}`);
  }

  if (filters.contractType) {
    values.push(filters.contractType);
    where.push(`contract_type = $${values.length}`);
  }

  if (filters.salaryMin) {
    values.push(filters.salaryMin);
    where.push(`(salary_max IS NULL OR salary_max >= $${values.length})`);
  }

  if (filters.salaryMax) {
    values.push(filters.salaryMax);
    where.push(`(salary_min IS NULL OR salary_min <= $${values.length})`);
  }

  return {
    whereClause: where.length > 0 ? `WHERE ${where.join(" AND ")}` : "",
    values,
  };
};

const findAll = async ({ page = 1, limit = 20, filters = {} } = {}) => {
  const safePage = Math.max(Number(page) || 1, 1);
  const safeLimit = Math.min(Math.max(Number(limit) || 20, 1), 100);
  const offset = (safePage - 1) * safeLimit;
  const { whereClause, values } = buildFilters(filters);

  const dataParams = [...values, safeLimit, offset];
  const limitIndex = values.length + 1;
  const offsetIndex = values.length + 2;

  const [dataResult, countResult] = await Promise.all([
    db.query(
      `
        SELECT
          id,
          external_id,
          title,
          company,
          location,
          contract_type,
          salary_min,
          salary_max,
          source,
          url,
          description,
          created_at,
          updated_at
        FROM offers
        ${whereClause}
        ORDER BY created_at DESC
        LIMIT $${limitIndex}
        OFFSET $${offsetIndex}
      `,
      dataParams
    ),
    db.query(
      `
        SELECT COUNT(*)::int AS total
        FROM offers
        ${whereClause}
      `,
      values
    ),
  ]);

  const total = countResult.rows[0]?.total || 0;

  return {
    data: dataResult.rows.map(mapOffer),
    pagination: {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages: Math.ceil(total / safeLimit),
    },
  };
};

const findById = async (id) => {
  const result = await db.query(
    `
      SELECT
        id,
        external_id,
        title,
        company,
        location,
        contract_type,
        salary_min,
        salary_max,
        source,
        url,
        description,
        created_at,
        updated_at
      FROM offers
      WHERE id = $1
      LIMIT 1
    `,
    [id]
  );

  return mapOffer(result.rows[0]);
};

module.exports = {
  findAll,
  findById,
};
