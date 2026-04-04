import axiosInstance from '../api/axios';

export const dashboardService = {
  getDashboard: async () => {
    const response = await axiosInstance.get('/dashboard');
    return response.data;
  },
};
