const express = require("express");
const router = express.Router();
const CareerRole = require("../models/CareerRole");

router.post("/skill-gap", async (req, res) => {
  try {
    const { career, userSkills } = req.body;

    if (!career || !userSkills || !Array.isArray(userSkills)) {
      return res.status(400).json({
        message: "Please provide 'career' (string) and 'userSkills' (array)"
      });
    }

    const role = await CareerRole.findOne({ title: career });

    if (!role) {
      return res.status(404).json({ message: "Career not found" });
    }

    const normalizedUserSkills = userSkills.map((s) => s.toLowerCase());

    const missingSkills = role.requiredSkills.filter(
      (skill) => !normalizedUserSkills.includes(skill.toLowerCase())
    );

    const matchedSkills = role.requiredSkills.filter((skill) =>
      normalizedUserSkills.includes(skill.toLowerCase())
    );

    res.json({
      career: role.title,
      totalRequired: role.requiredSkills.length,
      matchedSkills,
      missingSkills,
      matchPercentage: Math.round(
        (matchedSkills.length / role.requiredSkills.length) * 100
      )
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
