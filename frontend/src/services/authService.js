import axiosInstance from '../api/axios';

export const authService = {
  signup: async (email, password, fullName) => {
    const response = await axiosInstance.post('/auth/signup', {
      email,
      password,
      fullName,
    });
    return response.data;
  },

  login: async (email, password) => {
    const response = await axiosInstance.post('/auth/login', {
      email,
      password,
    });
    return response.data;
  },

  googleAuth: () => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
    window.location.href = `${apiUrl}/auth/google`;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
};
