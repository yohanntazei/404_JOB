const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const { env } = require("../config/env");

const buildPayload = (user, type) => ({
  sub: user.id,
  email: user.email,
  role: user.role,
  type,
});

const signAccessToken = (user) => {
  return jwt.sign(buildPayload(user, "access"), env.jwtSecret, {
    expiresIn: env.jwtAccessExpiresIn,
  });
};

const signRefreshToken = (user) => {
  return jwt.sign(
    {
      ...buildPayload(user, "refresh"),
      nonce: crypto.randomBytes(24).toString("hex"),
    },
    env.jwtSecret,
    {
      expiresIn: env.jwtRefreshExpiresIn,
    }
  );
};

const verifyToken = (token, expectedType) => {
  const payload = jwt.verify(token, env.jwtSecret);

  if (expectedType && payload.type !== expectedType) {
    const error = new Error("Invalid token type.");
    error.statusCode = 401;
    throw error;
  }

  return payload;
};

module.exports = {
  signAccessToken,
  signRefreshToken,
  verifyToken,
};
