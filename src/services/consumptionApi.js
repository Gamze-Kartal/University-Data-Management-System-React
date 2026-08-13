import axios from 'axios';

export const getConsumptionDashboard = async (yearId, monthId) => {
  const response = await axios.get('/api/consumption/dashboard', {
    params: {
      yearId: yearId || undefined,
      monthId: monthId || undefined,
    },
  });

  return response.data;
};