import axios from 'axios';

export const getParkingDashboard = async () => {
  const response = await axios.get('/api/parking/dashboard');
  return response.data;
};