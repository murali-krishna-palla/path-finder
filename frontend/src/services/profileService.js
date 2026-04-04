import axiosInstance from '../api/axios';

export const profileService = {
  getProfile: async () => {
    const response = await axiosInstance.get('/profile');
    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await axiosInstance.put('/profile', profileData);
    return response.data;
  },

  updateSkills: async (skills) => {
    const response = await axiosInstance.put('/profile/skills', { skills });
    return response.data;
  },

  updateInterests: async (interests) => {
    const response = await axiosInstance.put('/profile/interests', { interests });
    return response.data;
  },

  updateCareerGoal: async (careerGoal) => {
    const response = await axiosInstance.put('/profile/career-goal', { careerGoal });
    return response.data;
  },

  uploadProfilePic: async (file) => {
    const formData = new FormData();
    formData.append('profilePic', file);
    const response = await axiosInstance.post('/profile/upload-pic', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};
