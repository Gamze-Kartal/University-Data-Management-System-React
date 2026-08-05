/**
 * Yemekhane verileri — kaynak: yemekhane.js
 */

export const MONTHS_SHORT = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];

export const MONTHS_FULL = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
];

export const monthlyByYear = {
  2024: [98200, 91500, 104300, 101200, 96800, 45200, 28500, 31200, 118400, 125600, 121800, 108900],
  2025: [112400, 105800, 119200, 116500, 108900, 48900, 30100, 33400, 128700, 135200, 131500, 119800],
  2026: [121500, 114200, 128800, 124600, 118300, 52100, 0, 0, 0, 0, 0, 0],
};

export const yearlyIncome = [
  { year: 2021, income: 18500000 },
  { year: 2022, income: 22400000 },
  { year: 2023, income: 26800000 },
  { year: 2024, income: 31250000 },
  { year: 2025, income: 35800000 },
  { year: 2026, income: 18640000 },
];

export const dailyBreakdown = [
  { label: 'Kahvaltı', count: 1240, icon: 'fa-mug-saucer', color: '#f59e0b' },
  { label: 'Öğle', count: 4860, icon: 'fa-sun', color: '#10b981' },
  { label: 'Akşam', count: 3120, icon: 'fa-moon', color: '#6366f1' },
  { label: 'Personel', count: 680, icon: 'fa-user-tie', color: '#06b6d4' },
];

export const AVG_MEAL_PRICE = 45;

export const AVAILABLE_YEARS = Object.keys(monthlyByYear).map(Number).sort((a, b) => b - a);

export const DEFAULT_YEAR = 2026;

export const INCOME_BAR_COLORS = ['#6366f1', '#10b981', '#f59e0b', '#06b6d4', '#a855f7', '#f43f5e'];

export function fmt(n) {
  return Number(n).toLocaleString('tr-TR') + ' ₺';
}

export function fmtNum(n) {
  return Number(n).toLocaleString('tr-TR');
}

export function daysInMonth(monthIndex, year) {
  return new Date(year, monthIndex + 1, 0).getDate();
}

export function getTodayTotal() {
  return dailyBreakdown.reduce((s, d) => s + d.count, 0);
}

export function getCurrentMonthIndex(year) {
  return year === 2026 ? 5 : 11;
}

export function getCafeteriaKpis(year) {
  const data = monthlyByYear[year] || [];
  const todayTotal = getTodayTotal();
  const currentMonthIdx = getCurrentMonthIndex(year);
  const monthPass = data[currentMonthIdx] || data.filter(Boolean).slice(-1)[0] || 0;
  const yearIncomeEntry = yearlyIncome.find((y) => y.year === year);

  let totalPass = 0;
  let totalDays = 0;
  data.forEach((v, i) => {
    if (v > 0) {
      totalPass += v;
      totalDays += daysInMonth(i, year);
    }
  });
  const avgDaily = totalDays ? Math.round(totalPass / totalDays) : 0;

  return {
    todayTotal,
    monthPass,
    yearIncome: yearIncomeEntry ? yearIncomeEntry.income : null,
    avgDaily,
  };
}

export function getMonthlyTableRows(year) {
  const data = monthlyByYear[year] || [];
  return data
    .map((pass, i) => {
      if (pass <= 0) return null;
      const days = daysInMonth(i, year);
      const avg = Math.round(pass / days);
      const income = pass * AVG_MEAL_PRICE;
      return {
        month: MONTHS_FULL[i],
        monthIndex: i,
        year,
        pass,
        avg,
        income,
      };
    })
    .filter(Boolean);
}
