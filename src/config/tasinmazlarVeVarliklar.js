import axios from 'axios';

const API_URL = 'http://95.183.228.230:8080';

export const getAssetsSummary = async () => {
  const response = await axios.get(`${API_URL}/api/assets`);
  return response.data;
};

export const getAssetsSquareMeter = async () => {
  const response = await axios.get(`${API_URL}/api/assets/square-meter`);
  return response.data;
};

export const getAssetsRealEstates = async () => {
  const response = await axios.get(`${API_URL}/api/assets/real-estates`);
  return response.data;
};

export const getAssetsLaboratories = async () => {
  const response = await axios.get(`${API_URL}/api/assets/laboratories`);
  return response.data;
};

export const exportAssetsLaboratories = async () => {
  const response = await axios.get(
    `${API_URL}/api/assets/laboratories/export`,
    {
      responseType: 'blob',
    },
  );

  return response.data;
};

export const getAssetsAreaDistribution = async () => {
  const response = await axios.get(
    `${API_URL}/api/assets/area-distribution`,
  );

  return response.data;
};