const progressService = require("../services/progressService");


// UPDATE PROGRESS
const updateProgress = async (req, res) => {
  try {

    const { career, skill } = req.body;

    const progress = await progressService.updateProgress(
      req.userId,
      career,
      skill
    );

    res.json(progress);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// GET PROGRESS
const getProgress = async (req, res) => {
  try {

    const progress = await progressService.getProgress(
      req.userId,
      req.params.career
    );

    res.json(progress);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  updateProgress,
  getProgress
};