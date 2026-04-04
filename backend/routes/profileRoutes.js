const express = require("express");
const router = express.Router();

const profileController = require("../controllers/profileController");
const authMiddleware = require("../middleware/authMiddleware");


router.get("/profile", authMiddleware, profileController.getProfile);

router.put(
  "/profile",
  authMiddleware,
  profileController.updateProfile
);

router.put(
  "/profile/skills",
  authMiddleware,
  profileController.updateSkills
);

router.put(
  "/profile/interests",
  authMiddleware,
  profileController.updateInterests
);

router.put(
  "/profile/career-goal",
  authMiddleware,
  profileController.updateCareerGoal
);

module.exports = router;