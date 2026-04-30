const express = require("express");

const router = express.Router();

router.post("/register", (req, res) => {
  res.status(501).json({ error: "Register endpoint is not implemented yet." });
});

router.post("/login", (req, res) => {
  res.status(501).json({ error: "Login endpoint is not implemented yet." });
});

router.post("/refresh", (req, res) => {
  res.status(501).json({ error: "Refresh token endpoint is not implemented yet." });
});

module.exports = router;
