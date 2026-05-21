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
    skills: row.skills ?? [],
    remote: row.remote ?? null,
    requiredExperience: row.required_experience ?? null,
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
          skills,
          remote,
          required_experience,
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
        skills,
        remote,
        required_experience,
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

const mapOfferForStats = (row) => ({
  id: row.id,
  title: row.title,
  company: row.company,
  location: row.location,
  contractTypes: row.contract_type ? [row.contract_type] : [],
  remote: row.remote ?? null,
  salaryMin: row.salary_min,
  salaryMax: row.salary_max,
  requiredExperience: row.required_experience ?? null,
  skills: row.skills ?? [],
});

const mapOfferForRecommendation = (row) => ({
  id: row.id,
  sourceId: row.external_id || row.id,
  title: row.title,
  company: row.company,
  location: row.location,
  contractTypes: row.contract_type ? [row.contract_type] : [],
  remote: row.remote ?? null,
  descriptionRaw: row.description || "",
  skills: row.skills ?? [],
});

const findAllForStats = async () => {
  const result = await db.query(
    `
      SELECT
        id,
        title,
        company,
        location,
        contract_type,
        salary_min,
        salary_max,
        skills,
        remote,
        required_experience
      FROM offers
      ORDER BY created_at DESC
    `
  );

  return result.rows.map(mapOfferForStats);
};

const findAllForRecommendations = async () => {
  const result = await db.query(
    `
      SELECT
        id,
        external_id,
        title,
        company,
        location,
        contract_type,
        description,
        skills,
        remote
      FROM offers
      ORDER BY created_at DESC
    `
  );

  return result.rows.map(mapOfferForRecommendation);
};

const toSafeInt = (val) => {
  const n = parseInt(val, 10);
  return Number.isFinite(n) ? n : null;
};

const upsertFromNormalized = async (offer) => {
  const contractType = Array.isArray(offer.contractTypes)
    ? offer.contractTypes[0] || null
    : offer.contractType || null;

  const result = await db.query(
    `
      INSERT INTO offers (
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
        skills,
        remote,
        required_experience
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
      ON CONFLICT (external_id)
      DO UPDATE SET
        title = EXCLUDED.title,
        company = EXCLUDED.company,
        location = EXCLUDED.location,
        contract_type = EXCLUDED.contract_type,
        salary_min = EXCLUDED.salary_min,
        salary_max = EXCLUDED.salary_max,
        source = EXCLUDED.source,
        url = EXCLUDED.url,
        description = EXCLUDED.description,
        skills = EXCLUDED.skills,
        remote = EXCLUDED.remote,
        required_experience = EXCLUDED.required_experience,
        updated_at = NOW()
      RETURNING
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
        skills,
        remote,
        required_experience,
        created_at,
        updated_at
    `,
    [
      offer.sourceId,
      offer.title,
      offer.company,
      offer.location,
      contractType,
      offer.salaryMin,
      offer.salaryMax,
      offer.source,
      offer.url || null,
      offer.description,
      offer.skills ?? [],
      offer.remote ?? null,
      toSafeInt(offer.requiredExperience),
    ]
  );

  return mapOffer(result.rows[0]);
};

const upsertManyFromNormalized = async (offers) => {
  const saved = [];
  const failed = [];

  for (const offer of offers) {
    try {
      const savedOffer = await upsertFromNormalized(offer);
      saved.push(savedOffer);
    } catch (error) {
      failed.push({
        sourceId: offer.sourceId,
        error: error.message,
      });
    }
  }

  return {
    saved,
    failed,
  };
};

const createByCompany = async (offer, userId) => {
  const result = await db.query(
    `
      INSERT INTO offers (
        title, company, location, contract_type,
        salary_min, salary_max, description,
        skills, remote, required_experience,
        source, created_by
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 'company', $11)
      RETURNING
        id, external_id, title, company, location, contract_type,
        salary_min, salary_max, source, url, description,
        skills, remote, required_experience, created_at, updated_at
    `,
    [
      offer.title,
      offer.company,
      offer.location || null,
      offer.contractType || null,
      offer.salaryMin || null,
      offer.salaryMax || null,
      offer.description || "",
      offer.skills ?? [],
      offer.remote || null,
      toSafeInt(offer.requiredExperience),
      userId,
    ]
  );

  return mapOffer(result.rows[0]);
};

const updateByCompany = async (id, offer, userId) => {
  const existing = await db.query(
    `SELECT created_by FROM offers WHERE id = $1`,
    [id]
  );

  if (!existing.rows[0]) return null;
  if (existing.rows[0].created_by !== userId) {
    const err = new Error("Forbidden.");
    err.statusCode = 403;
    throw err;
  }

  const result = await db.query(
    `
      UPDATE offers SET
        title = COALESCE($1, title),
        company = COALESCE($2, company),
        location = COALESCE($3, location),
        contract_type = COALESCE($4, contract_type),
        salary_min = COALESCE($5, salary_min),
        salary_max = COALESCE($6, salary_max),
        description = COALESCE($7, description),
        skills = COALESCE($8, skills),
        remote = COALESCE($9, remote),
        required_experience = COALESCE($10, required_experience),
        updated_at = NOW()
      WHERE id = $11
      RETURNING
        id, external_id, title, company, location, contract_type,
        salary_min, salary_max, source, url, description,
        skills, remote, required_experience, created_at, updated_at
    `,
    [
      offer.title || null,
      offer.company || null,
      offer.location || null,
      offer.contractType || null,
      offer.salaryMin || null,
      offer.salaryMax || null,
      offer.description || null,
      offer.skills || null,
      offer.remote || null,
      toSafeInt(offer.requiredExperience),
      id,
    ]
  );

  return mapOffer(result.rows[0]);
};

const deleteByCompany = async (id, userId) => {
  const existing = await db.query(
    `SELECT created_by FROM offers WHERE id = $1`,
    [id]
  );

  if (!existing.rows[0]) return false;
  if (existing.rows[0].created_by !== userId) {
    const err = new Error("Forbidden.");
    err.statusCode = 403;
    throw err;
  }

  await db.query(`DELETE FROM offers WHERE id = $1`, [id]);
  return true;
};

const findByCompanyUser = async (userId) => {
  const result = await db.query(
    `
      SELECT
        id, external_id, title, company, location, contract_type,
        salary_min, salary_max, source, url, description,
        skills, remote, required_experience, created_at, updated_at
      FROM offers
      WHERE created_by = $1
      ORDER BY created_at DESC
    `,
    [userId]
  );

  return result.rows.map(mapOffer);
};

module.exports = {
  findAll,
  findById,
  findAllForStats,
  findAllForRecommendations,
  upsertFromNormalized,
  upsertManyFromNormalized,
  createByCompany,
  updateByCompany,
  deleteByCompany,
  findByCompanyUser,
};
