const express = require("express");
const authController = require("../controllers/auth.controller");
const { authLimiter } = require("../middlewares/rateLimit.middleware");
const {
  validateAuthCredentials,
  validateLoginCredentials,
  validateRefreshToken,
} = require("../middlewares/validation.middleware");

const router = express.Router();

router.use(authLimiter);

router.post("/register", validateAuthCredentials, authController.register);

router.post("/login", validateLoginCredentials, authController.login);

router.post("/refresh", validateRefreshToken, authController.refresh);

router.post("/logout", validateRefreshToken, authController.logout);

module.exports = router;
