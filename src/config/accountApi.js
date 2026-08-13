import axios from 'axios';

const BASE_URL = 'http://95.183.228.230:8080';

const apiClient = axios.create({
  baseURL: BASE_URL,
});

export const accountApi = {
  getSettings: async () => {
    const response = await apiClient.get('/api/account/settings');
    return response.data;
  },
  updatePassword: async (data) => {
    const response = await apiClient.put('/api/account/password', data);
    return response.data;
  },
  updateTwoFactor: async (data) => {
    const response = await apiClient.put('/api/account/two-factor', data);
    return response.data;
  }
};