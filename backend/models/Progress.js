const mongoose = require("mongoose");

const ProgressSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  career: {
    type: String,
    required: true
  },

  completedSkills: [
    {
      type: String
    }
  ]

},
{ timestamps: true });

module.exports = mongoose.model("Progress", ProgressSchema);