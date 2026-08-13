import axios from 'axios';

export const getPublicationSummary = async () => {
  const response = await axios.get('/api/publications/summary');
  return response.data;
};

export const getPublicationFaculties = async () => {
  const response = await axios.get('/api/publications/faculties');
  return response.data;
};

export const getPublicationFacultyDetail = async (facultyId) => {
  const response = await axios.get(
    `/api/publications/faculties/${facultyId}`
  );

  return response.data;
};

export const getPublicationTypeDetail = async (publicationType) => {
  const response = await axios.get(
    `/api/publications/details/${publicationType}`
  );

  return response.data;
};