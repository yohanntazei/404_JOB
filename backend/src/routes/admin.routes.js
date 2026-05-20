const express = require("express");
const { authenticate } = require("../middlewares/auth.middleware");
const { requireRole } = require("../middlewares/roles.middleware");
const { listUsers, updateUserRole } = require("../controllers/admin.controller");

const router = express.Router();

router.get("/users", authenticate, requireRole("admin"), listUsers);
router.patch("/users/:id/role", authenticate, requireRole("admin"), updateUserRole);

module.exports = router;
