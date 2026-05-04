const bcrypt = require("bcrypt");
const User = require("../models/User.model");
const Role = require("../models/Role.model");
const { env } = require("../config/env");
const {
  signAccessToken,
  signRefreshToken,
  verifyToken,
} = require("../services/token.service");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const publicUser = (user) => ({
  id: user.id,
  email: user.email,
  role: user.role,
  createdAt: user.createdAt,
});

const authResponse = async (user, statusCode, res) => {
  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);
  const refreshTokenHash = await bcrypt.hash(refreshToken, env.bcryptSaltRounds);

  await User.updateRefreshTokenHash(user.id, refreshTokenHash);

  return res.status(statusCode).json({
    user: publicUser(user),
    accessToken,
    refreshToken,
  });
};

const validateCredentials = ({ email, password }) => {
  if (!email || !password) {
    return "Email and password are required.";
  }

  if (!emailPattern.test(email)) {
    return "Email format is invalid.";
  }

  if (password.length < 8) {
    return "Password must contain at least 8 characters.";
  }

  return null;
};

const register = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const validationError = validateCredentials({ email, password });

    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    const existingUser = await User.findByEmail(email);

    if (existingUser) {
      return res.status(409).json({ error: "Email is already registered." });
    }

    const defaultRole = await Role.findDefaultUserRole();

    if (!defaultRole) {
      return res.status(500).json({ error: "Default user role is missing." });
    }

    const passwordHash = await bcrypt.hash(password, env.bcryptSaltRounds);
    const user = await User.create({
      email,
      passwordHash,
      roleId: defaultRole.id,
    });

    return authResponse(user, 201, res);
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({ error: "Email is already registered." });
    }

    return next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }

    const user = await User.findByEmail(email);

    if (!user) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);

    if (!passwordMatches) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    return authResponse(user, 200, res);
  } catch (error) {
    return next(error);
  }
};

const refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({ error: "Refresh token is required." });
    }

    const payload = verifyToken(refreshToken, "refresh");
    const user = await User.findById(payload.sub);

    if (!user || !user.refreshTokenHash) {
      return res.status(401).json({ error: "Invalid refresh token." });
    }

    const tokenMatches = await bcrypt.compare(refreshToken, user.refreshTokenHash);

    if (!tokenMatches) {
      return res.status(401).json({ error: "Invalid refresh token." });
    }

    return authResponse(user, 200, res);
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return res.status(401).json({ error: "Invalid or expired refresh token." });
    }

    return next(error);
  }
};

const logout = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({ error: "Refresh token is required." });
    }

    const payload = verifyToken(refreshToken, "refresh");
    await User.clearRefreshTokenHash(payload.sub);

    return res.status(204).send();
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return res.status(204).send();
    }

    return next(error);
  }
};

module.exports = {
  register,
  login,
  refresh,
  logout,
};
