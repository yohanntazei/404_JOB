const express = require("express");
const authController = require("../controllers/auth.controller");
const { authLimiter } = require("../middlewares/rateLimit.middleware");
const {
  validateAuthCredentials,
  validateLoginCredentials,
  validateRefreshToken,
  validateProfileUpdate,
  validatePasswordUpdate,
  validateAccountDeletion,
} = require("../middlewares/validation.middleware");
const { authenticate } = require("../middlewares/auth.middleware");

const router = express.Router();

router.use(authLimiter);

router.post("/register", validateAuthCredentials, authController.register);

router.post("/login", validateLoginCredentials, authController.login);

router.post("/refresh", validateRefreshToken, authController.refresh);

router.post("/logout", validateRefreshToken, authController.logout);

router.get("/me", authenticate, authController.me);

router.patch("/me", authenticate, validateProfileUpdate, authController.updateMe);

router.patch("/password", authenticate, validatePasswordUpdate, authController.updatePassword);

router.delete("/me", authenticate, validateAccountDeletion, authController.deleteMe);

module.exports = router;
