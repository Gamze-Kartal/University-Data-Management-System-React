import axios from 'axios';

export const getDonationDashboard = async () => {
  const response = await axios.get('/api/donations/dashboard');

  return response.data;
};