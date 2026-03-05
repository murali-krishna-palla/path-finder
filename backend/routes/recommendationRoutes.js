const express = require("express");
const router = express.Router();
const CareerRole = require("../models/CareerRole");

router.post("/recommend-career", async (req, res) => {
  try {

    const { skills } = req.body;

    if (!skills || !Array.isArray(skills)) {
      return res.status(400).json({
        message: "Please provide skills as an array"
      });
    }

    const normalizedSkills = skills.map((s) => s.toLowerCase());

    const careers = await CareerRole.find();

    const recommendations = careers.map((career) => {

      const matchedSkills = career.requiredSkills.filter((skill) =>
        normalizedSkills.includes(skill.toLowerCase())
      );

      const matchScore =
        matchedSkills.length / career.requiredSkills.length;

      return {
        career: career.title,
        domain: career.domain,
        matchedSkills: matchedSkills,
        score: Math.round(matchScore * 100)
      };
    });

    recommendations.sort((a, b) => b.score - a.score);

    res.json({
      recommendations: recommendations.slice(0, 5)
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;