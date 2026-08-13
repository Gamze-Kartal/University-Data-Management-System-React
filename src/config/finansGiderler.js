import axios from 'axios';

const API_URL = 'http://95.183.228.230:8080';

export const getExpenseSummary = async () => {
  const response = await axios.get(`${API_URL}/api/finance/expense`);
  return response.data;
};

export const getExpenseMonthly = async () => {
  const response = await axios.get(`${API_URL}/api/finance/expense/monthly`);
  return response.data;
};

export const getExpenseItems = async () => {
  const response = await axios.get(`${API_URL}/api/finance/expense/items`);
  return response.data;
};

export const exportExpense = async (year) => {
  const response = await axios.get(`${API_URL}/api/finance/expense/export`,
    {
      params: {
        year: year,
      },
      responseType: 'blob',
    });
  return response.data;
};

export const getExpenseDistribution = async (year) => {
  const response = await axios.get(`${API_URL}/api/finance/expense/distribution`,
    {
      params: {
        year: year,
      },
    });
  return response.data;
};

export const getBudgetSummary = async (year) => {
  const response = await axios.get(`${API_URL}/api/finance/expense/budget-summary`,
    {
      params: {
        year: year,
      },
    });
  return response.data;
};
