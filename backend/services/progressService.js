const progressRepo = require("../repositories/progressRepository");


// UPDATE PROGRESS
const updateProgress = async (userId, career, skill) => {

  let progress = await progressRepo.findProgress(userId, career);

  if (!progress) {

    progress = await progressRepo.createProgress({
      userId,
      career,
      completedSkills: [skill]
    });

  } else {

    if (!progress.completedSkills.includes(skill)) {
      progress.completedSkills.push(skill);
      await progressRepo.saveProgress(progress);
    }
  }

  return progress;
};


// GET PROGRESS
const getProgress = async (userId, career) => {
  return await progressRepo.findProgress(userId, career);
};

module.exports = {
  updateProgress,
  getProgress
};