const userRepo = require("../repositories/userRepository");


// GET PROFILE
const getProfile = async (userId) => {
  return await userRepo.getUserById(userId);
};


// UPDATE PROFILE (NAME, EMAIL, BIO, LOCATION)
const updateProfile = async (userId, profileData) => {
  const allowedFields = ['name', 'email', 'bio', 'location', 'phone'];
  const updateData = {};
  
  allowedFields.forEach(field => {
    if (profileData[field] !== undefined) {
      updateData[field] = profileData[field];
    }
  });

  return await userRepo.updateUserById(userId, updateData);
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
  updateProfile,
  updateSkills,
  updateInterests,
  updateCareerGoal
};