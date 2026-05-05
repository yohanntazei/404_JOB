const express = require("express");
const offersController = require("../controllers/offers.controller");

const router = express.Router();

router.get("/", offersController.listOffers);

router.get("/:id", offersController.getOfferById);

module.exports = router;
