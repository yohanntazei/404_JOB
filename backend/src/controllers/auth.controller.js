const bcrypt = require("bcryptjs");
const User = require("../models/User.model");
const Role = require("../models/Role.model");
const { env } = require("../config/env");
const {
  signAccessToken,
  signRefreshToken,
  verifyToken,
} = require("../services/token.service");

const publicUser = (user) => ({
  id: user.id,
  email: user.email,
  firstName: user.firstName,
  lastName: user.lastName,
  birthDate: user.birthDate,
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

const register = async (req, res, next) => {
  try {
    const { email, password, firstName, lastName, role } = req.body;
    const existingUser = await User.findByEmail(email);

    if (existingUser) {
      return res.status(409).json({ error: "Email is already registered." });
    }

    const allowedRoles = ["user", "company"];
    const roleName = allowedRoles.includes(role) ? role : "user";
    const defaultRole = await Role.findByName(roleName);

    if (!defaultRole) {
      return res.status(500).json({ error: "Default user role is missing." });
    }

    const passwordHash = await bcrypt.hash(password, env.bcryptSaltRounds);
    const user = await User.create({
      email,
      passwordHash,
      roleId: defaultRole.id,
      firstName,
      lastName,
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

const me = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.sub);

    if (!user) {
      return res.status(404).json({ error: "User not found." });
    }

    return res.status(200).json({ user: publicUser(user) });
  } catch (error) {
    return next(error);
  }
};

const updateMe = async (req, res, next) => {
  try {
    const { email, firstName, lastName, birthDate } = req.body;
    const existingUser = await User.findByEmail(email);

    if (existingUser && existingUser.id !== req.user.sub) {
      return res.status(409).json({ error: "Email is already registered." });
    }

    const updated = await User.updateProfile(req.user.sub, {
      email,
      firstName,
      lastName,
      birthDate,
    });

    if (!updated) {
      return res.status(404).json({ error: "User not found." });
    }

    return res.status(200).json({ user: publicUser(updated) });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({ error: "Email is already registered." });
    }

    return next(error);
  }
};

const updatePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user.sub);

    if (!user) {
      return res.status(404).json({ error: "User not found." });
    }

    const passwordMatches = await bcrypt.compare(currentPassword, user.passwordHash);

    if (!passwordMatches) {
      return res.status(401).json({ error: "Invalid current password." });
    }

    const passwordHash = await bcrypt.hash(newPassword, env.bcryptSaltRounds);
    await User.updatePasswordHash(user.id, passwordHash);

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};

const deleteMe = async (req, res, next) => {
  try {
    const { password } = req.body;
    const user = await User.findById(req.user.sub);

    if (!user) {
      return res.status(404).json({ error: "User not found." });
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);

    if (!passwordMatches) {
      return res.status(401).json({ error: "Invalid password." });
    }

    await User.deleteById(user.id);
    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  register,
  login,
  refresh,
  logout,
  me,
  updateMe,
  updatePassword,
  deleteMe,
};
