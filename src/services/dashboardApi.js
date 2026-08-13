import axios from 'axios';

export const getDashboardSummary = async () => {
  const response = await axios.get('/api/dashboard/summary');
  return response.data;
};

export const getStudentsByFaculty = async () => {
  const response = await axios.get('/api/dashboard/students-by-faculty');
  return response.data;
};

export const getPersonnelDistribution = async () => {
  const response = await axios.get('/api/dashboard/personnel-distribution');
  return response.data;
};

export const getEducationLevelDistribution = async () => {
  const response = await axios.get('/api/dashboard/level-of-education');
  return response.data;
};