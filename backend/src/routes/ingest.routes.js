const express = require("express");

const router = express.Router();

router.post("/welovedevs", (req, res) => {
  res.status(501).json({ error: "WeLoveDevs ingestion endpoint is not implemented yet." });
});

module.exports = router;
