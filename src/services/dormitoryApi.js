import axios from 'axios';

export const getDormitoryDashboard = async () => {
  const response = await axios.get('/api/dormitories/dashboard');
  return response.data;
};