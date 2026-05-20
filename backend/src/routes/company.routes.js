const express = require("express");
const companyController = require("../controllers/company.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const { requireRole } = require("../middlewares/roles.middleware");
const { validateUuidParam } = require("../middlewares/validation.middleware");

const router = express.Router();

router.use(authenticate, requireRole("company", "admin"));

router.post("/offers", companyController.createOffer);
router.get("/offers", companyController.listMyOffers);
router.put("/offers/:id", validateUuidParam("id"), companyController.updateOffer);
router.delete("/offers/:id", validateUuidParam("id"), companyController.deleteOffer);

module.exports = router;
