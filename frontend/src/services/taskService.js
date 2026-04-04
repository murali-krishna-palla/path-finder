import axiosInstance from '../api/axios';

export const taskService = {
  getTodaysTasks: async () => {
    const response = await axiosInstance.get('/tasks/today');
    return response.data;
  },

  getUpcomingTasks: async (days = 7) => {
    const response = await axiosInstance.get(`/tasks/upcoming`, {
      params: { days },
    });
    return response.data;
  },

  getTasksByCareer: async (career) => {
    const response = await axiosInstance.get(`/tasks/career/${career}`);
    return response.data;
  },

  getCompletedTasks: async (career = null) => {
    const response = await axiosInstance.get('/tasks/completed', {
      params: career ? { career } : {},
    });
    return response.data;
  },

  getTaskStats: async () => {
    const response = await axiosInstance.get('/tasks/stats');
    return response.data;
  },
};
