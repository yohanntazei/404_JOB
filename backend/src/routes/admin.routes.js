const express = require("express");
const { authenticate } = require("../middlewares/auth.middleware");
const { requireRole } = require("../middlewares/roles.middleware");

const router = express.Router();

router.get("/stats", authenticate, requireRole("admin"), (req, res) => {
  res.status(501).json({ error: "Admin stats endpoint is not implemented yet." });
});

module.exports = router;
