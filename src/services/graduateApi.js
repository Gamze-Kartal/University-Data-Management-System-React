import axios from 'axios';

export const getGraduateSummary = async () => {
  const response = await axios.get('/api/graduate');
  return response.data;
};

export const getGraduateLevelOfEducation = async () => {
  const response = await axios.get('/api/graduate/level-of-education');
  return response.data;
};

export const getGraduateLastThreeYears = async () => {
  const response = await axios.get('/api/graduate/last-three-year');
  return response.data;
};

export const getGraduateByFaculty = async () => {
  const response = await axios.get('/api/graduate/faculty');
  return response.data;
};