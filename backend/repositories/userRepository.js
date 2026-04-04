const User = require("../models/User");

const findByEmail = (email) => User.findOne({ email });

const findById = (id) => User.findById(id);

const findByProvider = (providerId) =>
  User.findOne({ providerId });

const createUser = (data) => User.create(data);

const updateUser = (id, data) =>
  User.findByIdAndUpdate(id, data, { new: true });

const findByResetToken = (token) =>
  User.findOne({
    resetPasswordToken: token,
    resetPasswordExpire: { $gt: Date.now() }
  });
  const updateUserById = (id, data) =>
  User.findByIdAndUpdate(id, data, { new: true });

const getUserById = (id) =>
  User.findById(id).select("-password");

module.exports = {
  findByEmail,
  findById,
  findByProvider,
  createUser,
  updateUser,
  findByResetToken,
   updateUserById,
  getUserById
};