const userRepo = require("../repositories/userRepository");
const progressRepo = require("../repositories/progressRepository");
const CareerRole = require("../models/CareerRole");

const getDashboard = async (userId) => {

  // 1. Profile
  const user = await userRepo.getUserById(userId);

  // 2. All progress
  const progress = await progressRepo.findAllProgressByUser(userId);

  // 3. Recommendations (based on skills)
  const careers = await CareerRole.find();

  const userSkills = user.skills || [];

  const recommendations = careers
    .map((career) => {
      const matched = career.requiredSkills.filter(skill =>
        userSkills.includes(skill)
      );

      return {
        title: career.title,
        score: matched.length
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  // 4. Stats
  const completedSkills = progress.reduce(
    (acc, p) => acc + p.completedSkills.length,
    0
  );

  return {
    profile: user,
    progress,
    recommendations,
    stats: {
      completedSkills
    }
  };
};

module.exports = { getDashboard };