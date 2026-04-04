const userRepo = require("../repositories/userRepository");


// GET PROFILE
const getProfile = async (userId) => {
  return await userRepo.getUserById(userId);
};


// UPDATE SKILLS
const updateSkills = async (userId, skills) => {
  return await userRepo.updateUserById(userId, { skills });
};


// UPDATE INTERESTS
const updateInterests = async (userId, interests) => {
  return await userRepo.updateUserById(userId, { interests });
};


// UPDATE CAREER GOAL
const updateCareerGoal = async (userId, careerGoal) => {
  return await userRepo.updateUserById(userId, { careerGoal });
};

module.exports = {
  getProfile,
  updateSkills,
  updateInterests,
  updateCareerGoal
};