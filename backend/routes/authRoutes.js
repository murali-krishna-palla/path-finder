const express = require("express");
const router = express.Router();
const passport = require("passport");

const validate = require("../middleware/validate");
const authController = require("../controllers/authController");
const {
  signupValidation,
  loginValidation
} = require("../middleware/validators");


// SIGNUP
router.post(
  "/signup",
  signupValidation,
  validate,
  authController.signup
);


// LOGIN
router.post(
  "/login",
  loginValidation,
  validate,
  authController.login
);

// FORGOT PASSWORD
router.post(
  "/forgot-password",
  authController.forgotPassword
);

// RESET PASSWORD
router.post(
  "/reset-password/:token",
  authController.resetPassword
);

// CHANGE PASSWORD
router.post(
  "/change-password",
  authController.changePassword
);

// GOOGLE OAUTH
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/login" }),
  authController.googleCallback
);

module.exports = router;