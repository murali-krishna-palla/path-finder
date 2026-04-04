const profileService = require("../services/profileService");


// GET PROFILE
const getProfile = async (req, res) => {
  try {

    const user = await profileService.getProfile(req.userId);

    res.json(user);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// UPDATE PROFILE (NAME, EMAIL, BIO, LOCATION, PHONE)
const updateProfile = async (req, res) => {
  try {

    const user = await profileService.updateProfile(req.userId, req.body);

    res.json(user);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// UPDATE SKILLS
const updateSkills = async (req, res) => {
  try {

    const user = await profileService.updateSkills(
      req.userId,
      req.body.skills
    );

    res.json(user);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// UPDATE INTERESTS
const updateInterests = async (req, res) => {
  try {

    const user = await profileService.updateInterests(
      req.userId,
      req.body.interests
    );

    res.json(user);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// UPDATE CAREER GOAL
const updateCareerGoal = async (req, res) => {
  try {

    const user = await profileService.updateCareerGoal(
      req.userId,
      req.body.careerGoal
    );

    res.json(user);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  updateSkills,
  updateInterests,
  updateCareerGoal
};