import axios from 'axios';

const BASE_URL = 'http://95.183.228.230:8080';

const apiClient = axios.create({
  baseURL: BASE_URL,
});

export const lojmanApi = {
  getDashboard: async () => {
    const response = await apiClient.get('/api/housing/dashboard');
    return response.data;
  }
};