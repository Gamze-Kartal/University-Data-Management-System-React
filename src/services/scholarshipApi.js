import axios from 'axios';

export const getScholarshipsDashboard = async () => {
  const response = await axios.get('/api/scholarships/dashboard');
  return response.data;
};