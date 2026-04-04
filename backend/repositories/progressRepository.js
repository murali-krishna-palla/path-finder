const Progress = require("../models/Progress");

const findProgress = (userId, career) => {
  return Progress.findOne({ userId, career });
};

const createProgress = (data) => {
  return Progress.create(data);
};

const saveProgress = (progress) => {
  return progress.save();
};
const findAllProgressByUser = (userId) => {
  return Progress.find({ userId });
};


module.exports = {
  findProgress,
  createProgress,
  saveProgress,
  findAllProgressByUser
};  
