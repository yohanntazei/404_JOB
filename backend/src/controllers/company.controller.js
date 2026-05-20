const Offer = require("../models/Offer.model");

const createOffer = async (req, res, next) => {
  try {
    const offer = await Offer.createByCompany(req.body, req.user.sub);
    return res.status(201).json({ data: offer });
  } catch (error) {
    return next(error);
  }
};

const listMyOffers = async (req, res, next) => {
  try {
    const offers = await Offer.findByCompanyUser(req.user.sub);
    return res.status(200).json({ data: offers });
  } catch (error) {
    return next(error);
  }
};

const updateOffer = async (req, res, next) => {
  try {
    const offer = await Offer.updateByCompany(req.params.id, req.body, req.user.sub);

    if (!offer) {
      return res.status(404).json({ error: "Offer not found." });
    }

    return res.status(200).json({ data: offer });
  } catch (error) {
    if (error.statusCode === 403) {
      return res.status(403).json({ error: "Forbidden." });
    }
    return next(error);
  }
};

const deleteOffer = async (req, res, next) => {
  try {
    const deleted = await Offer.deleteByCompany(req.params.id, req.user.sub);

    if (!deleted) {
      return res.status(404).json({ error: "Offer not found." });
    }

    return res.status(204).send();
  } catch (error) {
    if (error.statusCode === 403) {
      return res.status(403).json({ error: "Forbidden." });
    }
    return next(error);
  }
};

module.exports = { createOffer, listMyOffers, updateOffer, deleteOffer };
