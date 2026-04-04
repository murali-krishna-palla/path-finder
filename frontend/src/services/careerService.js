import axiosInstance from '../api/axios';

export const careerService = {
  getAllCareers: async () => {
    const response = await axiosInstance.get('/careers');
    return response.data;
  },

  recommendCareers: async (skills) => {
    const response = await axiosInstance.post('/recommend-career', { skills });
    return response.data;
  },

  getSkillGap: async (career, userSkills) => {
    const response = await axiosInstance.post('/skill-gap', {
      career,
      userSkills,
    });
    return response.data;
  },

  generateRoadmap: async (career, userLevel = 'beginner') => {
    const response = await axiosInstance.post('/generate-roadmap', {
      career,
      userLevel,
    });
    return response.data;
  },
};
