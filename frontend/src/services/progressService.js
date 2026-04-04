import axiosInstance from '../api/axios';

export const progressService = {
  updateProgress: async (career, taskId, status) => {
    const response = await axiosInstance.post('/progress/update', {
      career,
      taskId,
      status,
    });
    return response.data;
  },

  getProgress: async (career) => {
    const response = await axiosInstance.get(`/progress/${career}`);
    return response.data;
  },
};
