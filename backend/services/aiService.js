const axios = require('axios');

const generateRoadmapWithAI = async (careerTitle, careerDescription, userLevel = 'beginner') => {
  try {
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
      // Fallback to basic roadmap if API key not configured
      return generateBasicRoadmap(careerTitle, careerDescription, userLevel);
    }

    const prompt = `Create a detailed career roadmap for someone wanting to become a ${careerTitle}.
    
Career Description: ${careerDescription}
Current Level: ${userLevel}

Please provide a structured roadmap with:
1. Phase (Beginner, Intermediate, Advanced)
2. Duration in weeks
3. Key skills to learn
4. Projects or milestones
5. Resources and learning paths
6. Estimated time commitment

Format the response as a JSON array of phases with this structure:
[
  {
    "phase": "Phase name",
    "duration": "weeks",
    "skills": ["skill1", "skill2"],
    "projects": ["project1", "project2"],
    "resources": ["resource1", "resource2"],
    "timeCommitment": "hours/week"
  }
]

Provide realistic and actionable advice.`;

    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a career expert who creates detailed, personalized learning roadmaps. Respond with valid JSON only.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const content = response.data.choices[0].message.content;
    const roadmapData = JSON.parse(content);
    return roadmapData;
  } catch (error) {
    console.error('Error generating roadmap with AI:', error.message);
    // Fallback to basic roadmap
    return generateBasicRoadmap(careerTitle, careerDescription, userLevel);
  }
};

const generateBasicRoadmap = (careerTitle, careerDescription, userLevel = 'beginner') => {
  const phases = {
    beginner: [
      {
        phase: 'Foundation',
        duration: '8 weeks',
        skills: ['Core Concepts', 'Basic Tools', 'Essential Technologies'],
        projects: ['First Project', 'Learning Project'],
        resources: ['Official Documentation', 'Beginner Courses'],
        timeCommitment: '10-15 hours/week'
      },
      {
        phase: 'Intermediate',
        duration: '12 weeks',
        skills: ['Advanced Techniques', 'Framework Mastery', 'Best Practices'],
        projects: ['Real-world Projects', 'Open Source Contributions'],
        resources: ['Advanced Tutorials', 'Books', 'Mentorship'],
        timeCommitment: '15-20 hours/week'
      },
      {
        phase: 'Advanced',
        duration: '12 weeks',
        skills: ['Expert-level Skills', 'System Design', 'Leadership'],
        projects: ['Complex Projects', 'Building Tools'],
        resources: ['Research Papers', 'Advanced Courses', 'Masterclasses'],
        timeCommitment: '20-25 hours/week'
      }
    ],
    intermediate: [
      {
        phase: 'Skill Enhancement',
        duration: '6 weeks',
        skills: ['Advanced Techniques', 'Specialization'],
        projects: ['Portfolio Projects'],
        resources: ['Specialized Courses', 'Industry Resources'],
        timeCommitment: '12-15 hours/week'
      },
      {
        phase: 'Expert Development',
        duration: '10 weeks',
        skills: ['Mastery', 'Teaching Skills', 'Industry Leadership'],
        projects: ['Industry-leading Projects', 'Innovation'],
        resources: ['Expert Mentorship', 'Conferences', 'Networking'],
        timeCommitment: '18-20 hours/week'
      }
    ],
    advanced: [
      {
        phase: 'Specialization',
        duration: '8 weeks',
        skills: ['Deep Expertise', 'Thought Leadership'],
        projects: ['Cutting-edge Projects', 'Research & Development'],
        resources: ['Advanced Research', 'Expert Networks'],
        timeCommitment: '15-20 hours/week'
      }
    ]
  };

  return phases[userLevel] || phases.beginner;
};

module.exports = {
  generateRoadmapWithAI,
  generateBasicRoadmap
};
