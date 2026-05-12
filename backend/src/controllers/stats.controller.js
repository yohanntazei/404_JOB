const Offer = require("../models/Offer.model");
const { computeStats } = require("../data/analytics/stats");

const getStats = async (req, res, next) => {
  try {
    const offers = await Offer.findAllForStats();
    const stats = computeStats(offers);

    return res.status(200).json({ data: stats });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getStats,
};
