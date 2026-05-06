const Offer = require("../models/Offer.model");
const { collectAll } = require("../data/collectors/welovedevs.collector");

const ingestWeLoveDevs = async (req, res, next) => {
  try {
    const collectedOffers = await collectAll();
    const result = await Offer.upsertManyFromNormalized(collectedOffers);

    return res.status(200).json({
      source: "welovedevs",
      collected: collectedOffers.length,
      saved: result.saved.length,
      failed: result.failed.length,
      errors: result.failed,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  ingestWeLoveDevs,
};
