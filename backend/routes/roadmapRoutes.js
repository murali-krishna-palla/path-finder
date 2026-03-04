const express = require("express");
const router = express.Router();
const CareerRole = require("../models/CareerRole");

router.post("/generate-roadmap", async (req, res) => {
  try {

    const { career } = req.body;

    const role = await CareerRole.findOne({ title: career });

    if (!role) {
      return res.status(404).json({ message: "Career not found" });
    }

    const skills = role.requiredSkills;

    const roadmap = skills.map((skill, index) => {

      let level = "Intermediate";

      if (index < 2) level = "Beginner";
      else if (index > skills.length - 3) level = "Advanced";

      return {
        step: index + 1,
        skill: skill,
        level: level,
        suggestion: `Practice ${skill} through projects`
      };
    });

    res.json({
      career: role.title,
      domain: role.domain,
      difficulty: role.difficulty,
      roadmap: roadmap
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


module.exports = router;