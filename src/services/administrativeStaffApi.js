import axios from 'axios';

export const getAdministrativeStaffSummary = async () => {
  const response = await axios.get('/api/administrative-staff/summary');
  return response.data;
};

export const getAdministrativeStaffUnits = async () => {
  const response = await axios.get('/api/administrative-staff/units');
  return response.data;
};

export const getAdministrativeStaffCharts = async () => {
  const response = await axios.get('/api/administrative-staff/charts');
  return response.data;
};

export const getAdministrativeStaffDetail = async (id) => {
  const response = await axios.get(`/api/administrative-staff/${id}`);
  return response.data;
};

export const exportAdministrativeStaff = async () => {
  const response = await axios.get('/api/administrative-staff/export', {
    responseType: 'blob',
  });

  return response;
};