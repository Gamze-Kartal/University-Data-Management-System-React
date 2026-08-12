import axios from 'axios';

export const getFacultiesOverview = async () => {
  const response = await axios.get('/api/faculties/overview');
  return response.data;
};

export const getFacultyDetails = async (facultyId) => {
  const response = await axios.get(
    `/api/faculties/${facultyId}/details`
  );

  return response.data;
};