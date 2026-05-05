const Offer = require("../models/Offer.model");

const listOffers = async (req, res, next) => {
  try {
    const { page, limit, search, location, contractType, salaryMin, salaryMax } = req.query;

    const result = await Offer.findAll({
      page,
      limit,
      filters: {
        search,
        location,
        contractType,
        salaryMin: salaryMin ? Number(salaryMin) : undefined,
        salaryMax: salaryMax ? Number(salaryMax) : undefined,
      },
    });

    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
};

const getOfferById = async (req, res, next) => {
  try {
    const offer = await Offer.findById(req.params.id);

    if (!offer) {
      return res.status(404).json({ error: "Offer not found." });
    }

    return res.status(200).json({ data: offer });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  listOffers,
  getOfferById,
};
