import axios from 'axios';

export const getDiningDashboard = async () => {
  const response = await axios.get('/api/dining/dashboard');

  return response.data;
};