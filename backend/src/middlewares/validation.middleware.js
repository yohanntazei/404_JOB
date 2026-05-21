const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;

const validationError = (message) => {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
};

const normalizeOptionalName = (value, fieldName) => {
  if (value === undefined || value === null || value === "") {
    return null;
  }

  if (typeof value !== "string") {
    throw validationError(`${fieldName} must be a string.`);
  }

  const trimmed = value.trim();

  if (trimmed.length > 100) {
    throw validationError(`${fieldName} cannot exceed 100 characters.`);
  }

  return trimmed || null;
};

const normalizeOptionalDate = (value, fieldName) => {
  if (value === undefined || value === null || value === "") {
    return null;
  }

  if (typeof value !== "string" || !datePattern.test(value)) {
    throw validationError(`${fieldName} must use YYYY-MM-DD format.`);
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  if (Number.isNaN(date.getTime())) {
    throw validationError(`${fieldName} must be a valid date.`);
  }

  return value;
};

const validateAuthCredentials = (req, res, next) => {
  const { email, password, firstName, lastName } = req.body;

  if (!email || !password) {
    return next(validationError("Email and password are required."));
  }

  if (typeof email !== "string" || !emailPattern.test(email)) {
    return next(validationError("Email format is invalid."));
  }

  if (typeof password !== "string" || password.length < 8) {
    return next(validationError("Password must contain at least 8 characters."));
  }

  try {
    req.body.email = email.trim().toLowerCase();
    req.body.firstName = normalizeOptionalName(firstName, "firstName");
    req.body.lastName = normalizeOptionalName(lastName, "lastName");
    return next();
  } catch (error) {
    return next(error);
  }
};

const validateLoginCredentials = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(validationError("Email and password are required."));
  }

  if (typeof email !== "string" || typeof password !== "string") {
    return next(validationError("Email and password must be strings."));
  }

  req.body.email = email.trim().toLowerCase();
  return next();
};

const validateRefreshToken = (req, res, next) => {
  const { refreshToken } = req.body;

  if (!refreshToken || typeof refreshToken !== "string") {
    return next(validationError("Refresh token is required."));
  }

  return next();
};

const validateProfileUpdate = (req, res, next) => {
  const { email, firstName, lastName, birthDate } = req.body;

  if (!email) {
    return next(validationError("Email is required."));
  }

  if (typeof email !== "string" || !emailPattern.test(email)) {
    return next(validationError("Email format is invalid."));
  }

  try {
    req.body.email = email.trim().toLowerCase();
    req.body.firstName = normalizeOptionalName(firstName, "firstName");
    req.body.lastName = normalizeOptionalName(lastName, "lastName");
    req.body.birthDate = normalizeOptionalDate(birthDate, "birthDate");
    return next();
  } catch (error) {
    return next(error);
  }
};

const validatePasswordUpdate = (req, res, next) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return next(validationError("Current password and new password are required."));
  }

  if (typeof currentPassword !== "string" || typeof newPassword !== "string") {
    return next(validationError("Passwords must be strings."));
  }

  if (newPassword.length < 8) {
    return next(validationError("New password must contain at least 8 characters."));
  }

  return next();
};

const validateAccountDeletion = (req, res, next) => {
  const { password } = req.body;

  if (!password || typeof password !== "string") {
    return next(validationError("Password is required."));
  }

  return next();
};

const validateOfferQuery = (req, res, next) => {
  const { page, limit, salaryMin, salaryMax } = req.query;
  const numericFields = { page, limit, salaryMin, salaryMax };

  for (const [field, value] of Object.entries(numericFields)) {
    if (value !== undefined && Number.isNaN(Number(value))) {
      return next(validationError(`${field} must be a number.`));
    }
  }

  if (limit !== undefined && Number(limit) > 100) {
    return next(validationError("limit cannot be greater than 100."));
  }

  return next();
};

const validateUuidParam = (paramName) => {
  return (req, res, next) => {
    const value = req.params[paramName];

    if (!uuidPattern.test(value)) {
      return next(validationError(`${paramName} must be a valid UUID.`));
    }

    return next();
  };
};

module.exports = {
  validateAuthCredentials,
  validateLoginCredentials,
  validateRefreshToken,
  validateProfileUpdate,
  validatePasswordUpdate,
  validateAccountDeletion,
  validateOfferQuery,
  validateUuidParam,
};
