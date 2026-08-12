import axios from 'axios';

export const getEventDashboard = async () => {
  const response = await axios.get('/api/events/dashboard');

  return response.data;
};