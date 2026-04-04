const express = require("express");
const router = express.Router();

const progressController = require("../controllers/progressController");
const authMiddleware = require("../middleware/authMiddleware");


router.post(
  "/progress/update",
  authMiddleware,
  progressController.updateProgress
);

router.get(
  "/progress/:career",
  authMiddleware,
  progressController.getProgress
);

module.exports = router;