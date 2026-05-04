require("dotenv").config();

const requiredInProduction = ["JWT_SECRET", "POSTGRES_DB", "POSTGRES_USER", "POSTGRES_PASSWORD"];

const missing = requiredInProduction.filter((key) => {
  return process.env.NODE_ENV === "production" && !process.env[key];
});

if (missing.length > 0) {
  throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
}

const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.BACKEND_PORT || 3001),
  jwtSecret: process.env.JWT_SECRET || "dev_only_change_me",
  jwtAccessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN || "15m",
  jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "5d",
  bcryptSaltRounds: Number(process.env.BCRYPT_SALT_ROUNDS || 12),
  db: {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 5432),
    database: process.env.POSTGRES_DB || "git_hired",
    user: process.env.POSTGRES_USER || "git_hired",
    password: process.env.POSTGRES_PASSWORD || "change_me",
  },
};

module.exports = { env };
