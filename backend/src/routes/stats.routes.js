const express = require("express");
const statsController = require("../controllers/stats.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const { requireRole } = require("../middlewares/roles.middleware");

const router = express.Router();

router.get("/", authenticate, requireRole("admin"), statsController.getStats);

module.exports = router;
