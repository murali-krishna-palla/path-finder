const mongoose = require("mongoose");

const CareerRoleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  domain: {
    type: String
  },
  summary: {
    type: String
  },
  requiredSkills: [
    {
      type: String
    }
  ],
  difficulty: {
    type: String
  },
  averageSalaryIndia_LPA: {
    type: String
  },
  marketDemandScore: {
    type: Number
  }
});

module.exports = mongoose.model("CareerRole", CareerRoleSchema);