import axios from 'axios';
export const getSelectedYear = async (yearId) => {
  const response = await axios.get('/api/finance/debt-receivables', {
    params: { yearId },
  });

  return response.data;
};

export const getDebtReceivablesSummary = async (yearId) => {
  const response = await axios.get('/api/finance/debt-receivables/summary', {
    params: { yearId },
  });

  return response.data;
};

export const getDebtDistribution = async (yearId) => {
  const response = await axios.get(
    '/api/finance/debt-receivables/debt-distribution',
    {
      params: { yearId },
    }
  );

  return response.data;
};

export const getReceivableDistribution = async (yearId) => {
  const response = await axios.get(
    '/api/finance/debt-receivables/receivable-distribution',
    {
      params: { yearId },
    }
  );

  return response.data;
};

export const getDebtReceivableItems = async (yearId) => {
  const response = await axios.get(
    '/api/finance/debt-receivables/items',
    {
      params: { yearId },
    }
  );

  return response.data;
};

export const exportDebtReceivables = async (yearId) => {
  const response = await axios.get(
    '/api/finance/debt-receivables/export',
    {
      params: { yearId },
      responseType: 'blob',
    }
  );

  return response;
};