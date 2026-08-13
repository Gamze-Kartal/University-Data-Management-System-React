import axios from 'axios';

const BASE_URL = 'http://95.183.228.230:8080';

const apiClient = axios.create({
  baseURL: BASE_URL,
});

export const internationalApi = {
  getSummary: async () => {
    const response = await apiClient.get('/api/international');
    return response.data;
  },
  getMapData: async () => {
    const response = await apiClient.get('/api/international/map');
    return response.data;
  },
  getDepartmentBased: async () => {
    const response = await apiClient.get('/api/international/department-based');
    return response.data;
  },
  getCountries: async () => {
    const response = await apiClient.get('/api/countries');
    return response.data;
  }
};