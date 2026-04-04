const express = require("express");
const router = express.Router();
const CareerRole = require("../models/CareerRole");
const { generateRoadmapWithAI } = require("../services/aiService");
const authMiddleware = require("../middleware/authMiddleware");

// Generate AI-powered roadmap
router.post("/generate-roadmap", authMiddleware, async (req, res) => {
  try {
    const { career, userLevel = 'beginner' } = req.body;

    // Find the career details
    const role = await CareerRole.findOne({ title: career });

    if (!role) {
      return res.status(404).json({ message: "Career not found" });
    }

    // Generate roadmap using AI
    const roadmapPhases = await generateRoadmapWithAI(
      role.title,
      role.description || `A career in ${role.title}`,
      userLevel
    );

    // Transform the response into a more detailed format
    const detailedRoadmap = roadmapPhases.map((phase, index) => ({
      step: index + 1,
      ...phase,
      estimatedCompletion: new Date(Date.now() + (index * 8 * 7 * 24 * 60 * 60 * 1000)).toISOString()
    }));

    res.json({
      success: true,
      career: role.title,
      domain: role.domain,
      difficulty: role.difficulty,
      salary: role.salary,
      description: role.description,
      requiredSkills: role.requiredSkills,
      roadmap: detailedRoadmap,
      generatedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error generating roadmap:', error);
    res.status(500).json({ 
      success: false,
      error: error.message || 'Failed to generate roadmap' 
    });
  }
});

// Get all careers for roadmap selection
router.get("/careers", async (req, res) => {
  try {
    const careers = await CareerRole.find()
      .select('title domain difficulty salary')
      .limit(50);
    
    res.json({
      success: true,
      careers: careers.map(c => c.title)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get career details
router.get("/career/:careerTitle", async (req, res) => {
  try {
    const career = await CareerRole.findOne({ title: req.params.careerTitle });
    
    if (!career) {
      return res.status(404).json({ message: "Career not found" });
    }

    res.json({
      success: true,
      career
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;