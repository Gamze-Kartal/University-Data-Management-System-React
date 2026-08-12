import axios from 'axios';

export const getClassSummary = async () => {
  const response = await axios.get('/api/class');
  return response.data;
};

export const getClassTable = async () => {
  const response = await axios.get('/api/class/table');
  return response.data;
};

export const getClassGender = async () => {
  const response = await axios.get('/api/class/gender');
  return response.data;
};

export const getClassFacultyGender = async () => {
  const response = await axios.get('/api/class/faculty');
  return response.data;
};