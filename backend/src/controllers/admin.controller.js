const User = require("../models/User.model");
const Role = require("../models/Role.model");

const listUsers = async (req, res, next) => {
  try {
    const users = await User.findAll();
    const safe = users.map(({ id, email, firstName, lastName, birthDate, role, createdAt, updatedAt }) => ({
      id,
      email,
      firstName,
      lastName,
      birthDate,
      role,
      createdAt,
      updatedAt,
    }));
    return res.status(200).json({ data: safe });
  } catch (error) {
    return next(error);
  }
};

const updateUserRole = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!role) {
      return res.status(400).json({ error: "role is required." });
    }

    const roleRecord = await Role.findByName(role);
    if (!roleRecord) {
      return res.status(400).json({ error: `Unknown role: ${role}` });
    }

    if (req.user.id === id) {
      return res.status(403).json({ error: "Cannot change your own role." });
    }

    const updated = await User.updateRole(id, roleRecord.id);
    if (!updated) {
      return res.status(404).json({ error: "User not found." });
    }

    return res.status(200).json({
      data: { id: updated.id, email: updated.email, role: updated.role },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = { listUsers, updateUserRole };
