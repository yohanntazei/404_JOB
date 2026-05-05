const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({ data: [] });
});

router.get("/:id", (req, res) => {
  res.status(501).json({ error: "Offer detail endpoint is not implemented yet." });
});

module.exports = router;
