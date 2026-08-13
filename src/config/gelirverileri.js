import axios from 'axios';

const BASE_URL = 'http://95.183.228.230:8080';

const apiClient = axios.create({
  baseURL: BASE_URL,
});

export const financeApi = {
  getIncomeSummary: async (year) => {
    const response = await apiClient.get(`/api/finance/income`, { params: { year } });
    return response.data;
  },

  getMonthlyIncome: async (year) => {
    const response = await apiClient.get(`/api/finance/income/monthly`, { params: { year } });
    return response.data;
  },

  getIncomeItems: async (year) => {
    const response = await apiClient.get(`/api/finance/income/items`, { params: { year } });
    return response.data;
  },

  getIncomeDistribution: async (year) => {
    const response = await apiClient.get(`/api/finance/income/distribution`, { params: { year } });
    return response.data;
  },

  // 5. Gelir kategorisi özeti (YENİ EKLENEN)
  getCategorySummary: async (year) => {
    const response = await apiClient.get(`/api/finance/income/category-summary`, { params: { year } });
    return response.data;
  },

  exportToExcel: (year) => {
    window.open(`${BASE_URL}/api/finance/income/export?year=${year}`, '_blank');
  }
};