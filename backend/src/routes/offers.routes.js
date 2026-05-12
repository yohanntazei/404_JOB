const express = require("express");
const offersController = require("../controllers/offers.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const {
  validateOfferQuery,
  validateUuidParam,
} = require("../middlewares/validation.middleware");

const router = express.Router();

router.get("/", validateOfferQuery, offersController.listOffers);

router.get(
  "/:id/recommendations",
  authenticate,
  validateUuidParam("id"),
  offersController.getOfferRecommendations
);

router.get("/:id", validateUuidParam("id"), offersController.getOfferById);

module.exports = router;
