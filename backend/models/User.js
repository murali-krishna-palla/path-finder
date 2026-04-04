const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
{
  name: {
    type: String,
    required: true
  },

  username: {
    type: String,
    unique: true,
    sparse: true
  },

  email: {
    type: String,
    unique: true,
    sparse: true
  },

  phone: {
    type: String,
    unique: true,
    sparse: true
  },

  password: {
    type: String
  },

  provider: {
    type: String,
    enum: ["local", "google", "github", "linkedin"],
    default: "local"
  },

  providerId: {
    type: String
  },

  skills: [
    {
      type: String
    }
  ],

  interests: [
    {
      type: String
    }
  ],

  careerGoal: {
    type: String
  },

  bio: {
    type: String,
    default: ""
  },

  profilePic: {
    type: String,
    default: ""
  },

  location: {
    type: String,
    default: ""
  },

  isVerified: {
    type: Boolean,
    default: false
  },

  resetPasswordToken: String,
  resetPasswordExpire: Date
},
{ timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);