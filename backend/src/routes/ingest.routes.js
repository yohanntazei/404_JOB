const express = require("express");
const ingestController = require("../controllers/ingest.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const { requireRole } = require("../middlewares/roles.middleware");

const router = express.Router();

router.post(
  "/welovedevs",
  authenticate,
  requireRole("admin"),
  ingestController.ingestWeLoveDevs
);

module.exports = router;
