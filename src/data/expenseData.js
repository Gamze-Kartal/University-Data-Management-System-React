/**
 * Gider verileri — kaynak: gider.js
 */

export const AYLAR_KISA = [
  'Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara',
];

export const yearlyData = {
  2024: {
    odenek: 185000000,
    harcama: 168400000,
    items: [
      { ad: 'Personel giderleri', odenek: 82000000, harcama: 79800000 },
      { ad: 'Mal ve hizmet alımları', odenek: 45000000, harcama: 41200000 },
      { ad: 'Sermaye giderleri', odenek: 28000000, harcama: 24500000 },
      { ad: 'Cari transferler', odenek: 18000000, harcama: 16200000 },
      { ad: 'Diğer giderler', odenek: 12000000, harcama: 6700000 },
    ],
    monthly: [12800000, 11900000, 14200000, 13500000, 14800000, 15200000, 13800000, 12500000, 14900000, 14100000, 15500000, 15200000],
  },
  2025: {
    odenek: 210000000,
    harcama: 189500000,
    items: [
      { ad: 'Personel giderleri', odenek: 92000000, harcama: 89500000 },
      { ad: 'Mal ve hizmet alımları', odenek: 52000000, harcama: 47800000 },
      { ad: 'Sermaye giderleri', odenek: 32000000, harcama: 28600000 },
      { ad: 'Cari transferler', odenek: 20000000, harcama: 17800000 },
      { ad: 'Diğer giderler', odenek: 14000000, harcama: 5800000 },
    ],
    monthly: [14200000, 13500000, 15800000, 15100000, 16400000, 17100000, 15500000, 14200000, 16800000, 15900000, 17500000, 17500000],
  },
  2026: {
    odenek: 235000000,
    harcama: 98000000,
    items: [
      { ad: 'Personel giderleri', odenek: 102000000, harcama: 48500000 },
      { ad: 'Mal ve hizmet alımları', odenek: 58000000, harcama: 24200000 },
      { ad: 'Sermaye giderleri', odenek: 36000000, harcama: 12800000 },
      { ad: 'Cari transferler', odenek: 22000000, harcama: 8500000 },
      { ad: 'Diğer giderler', odenek: 17000000, harcama: 4000000 },
    ],
    monthly: [15200000, 14800000, 16500000, 15800000, 17200000, 18500000, 0, 0, 0, 0, 0, 0],
  },
};

export const EXPENSE_YEARS = [2026, 2025, 2024];

export function fmt(n) {
  return Number(n).toLocaleString('tr-TR') + ' ₺';
}

export function getYearData(year) {
  return yearlyData[year];
}

export function getExpenseKpis(data) {
  const kalan = data.odenek - data.harcama;
  const oran = Math.round((data.harcama / data.odenek) * 100);
  return { odenek: data.odenek, harcama: data.harcama, kalan, oran };
}

export function getSummaryCards(data) {
  const { odenek, harcama, kalan, oran } = getExpenseKpis(data);

  return [
    { ad: 'Toplam Ödenek', val: odenek, color: '#6366f1', pct: 100 },
    { ad: 'Toplam Harcama', val: harcama, color: '#f59e0b', pct: oran },
    { ad: 'Kalan Ödenek', val: kalan, color: '#10b981', pct: 100 - oran },
  ];
}

export function getTableRows(data) {
  return data.items.map((item) => {
    const kalan = item.odenek - item.harcama;
    const oran = Math.round((item.harcama / item.odenek) * 100);
    return { ...item, kalan, oran };
  });
}

export function buildExportRows(data) {
  return [
    ['Kalem', 'Ödenek', 'Harcama', 'Kalan', 'Oran (%)'],
    ...data.items.map((item) => [
      item.ad,
      item.odenek,
      item.harcama,
      item.odenek - item.harcama,
      Math.round((item.harcama / item.odenek) * 100),
    ]),
  ];
}
