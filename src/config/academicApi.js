import axios from 'axios';

const BASE_URL = 'http://95.183.228.230:8080';

const apiClient = axios.create({
  baseURL: BASE_URL,
});

export const academicApi = {
  // 1. Akademik personel listesi (Filtre veya departman bazlı çekilebilir)
  getStaffList: async (params) => {
    const response = await apiClient.get('/api/academic-staff', { params });
    return response.data;
  },

  // 2. Belirli bir personelin detayı ({id})
  getStaffDetail: async (id) => {
    const response = await apiClient.get(`/api/academic-staff/${id}`);
    return response.data;
  },

  // 3. Akademik personel genel özeti
  getSummary: async () => {
    const response = await apiClient.get('/api/academic-staff/summary');
    return response.data;
  },

  // 4. Grafik ve dağılım verileri (Unvan, cinsiyet, fakülte, trend)
  getChartsData: async () => {
    const response = await apiClient.get('/api/academic-staff/charts');
    return response.data;
  }
};