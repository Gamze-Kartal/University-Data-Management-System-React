/**
 * Tüketim verileri — kaynak: tuketim.js
 */

export const AYLAR = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
];

export const AYLAR_KISA = [
  'Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara',
];

/** Birim fiyatlar (tahmini) */
export const PRICE = { elektrik: 3.45, su: 18.5, gaz: 7.2 };

export const yearlyData = {
  2024: {
    elektrik: [920000, 880000, 850000, 780000, 720000, 690000, 810000, 840000, 760000, 800000, 870000, 940000],
    su: [18500, 17200, 16800, 19100, 22400, 26800, 31200, 29800, 24500, 20100, 17800, 16900],
    gaz: [142000, 128000, 98000, 62000, 28000, 12000, 8000, 9000, 22000, 54000, 98000, 138000],
  },
  2025: {
    elektrik: [950000, 910000, 875000, 805000, 745000, 710000, 835000, 870000, 790000, 825000, 900000, 975000],
    su: [19200, 17800, 17400, 19800, 23200, 27800, 32500, 31000, 25500, 21000, 18500, 17600],
    gaz: [148000, 132000, 102000, 65000, 30000, 13000, 8500, 9500, 24000, 58000, 105000, 145000],
  },
  2026: {
    elektrik: [980000, 935000, 900000, 820000, 760000, 730000, 0, 0, 0, 0, 0, 0],
    su: [19800, 18200, 18000, 20500, 24000, 28500, 0, 0, 0, 0, 0, 0],
    gaz: [152000, 136000, 105000, 68000, 32000, 14000, 0, 0, 0, 0, 0, 0],
  },
};

export const CONSUMPTION_YEARS = [2026, 2025, 2024];

export function fmtCurrency(n) {
  return Number(n).toLocaleString('tr-TR') + ' ₺';
}

export function sum(arr) {
  return arr.reduce((a, b) => a + b, 0);
}

export function getYearData(year) {
  return yearlyData[year];
}

export function monthCost(index, data) {
  return (
    data.elektrik[index] * PRICE.elektrik
    + data.su[index] * PRICE.su
    + data.gaz[index] * PRICE.gaz
  );
}

export function getConsumptionKpis(data) {
  const elektrik = sum(data.elektrik);
  const su = sum(data.su);
  const gaz = sum(data.gaz);
  const maliyet = elektrik * PRICE.elektrik + su * PRICE.su + gaz * PRICE.gaz;

  return { elektrik, su, gaz, maliyet };
}

export function getTypeCards(data) {
  const e = sum(data.elektrik);
  const s = sum(data.su);
  const g = sum(data.gaz);

  return [
    {
      label: 'Elektrik',
      value: e.toLocaleString('tr-TR') + ' kWh',
      sub: 'Yıllık toplam',
      color: '#f59e0b',
      icon: 'fa-bolt',
      pct: 100,
    },
    {
      label: 'Su',
      value: s.toLocaleString('tr-TR') + ' m³',
      sub: 'Yıllık toplam',
      color: '#06b6d4',
      icon: 'fa-droplet',
      pct: Math.min(100, Math.round((s / 300000) * 100)),
    },
    {
      label: 'Doğalgaz',
      value: g.toLocaleString('tr-TR') + ' m³',
      sub: 'Yıllık toplam',
      color: '#6366f1',
      icon: 'fa-fire-flame-simple',
      pct: Math.min(100, Math.round((g / 1200000) * 100)),
    },
  ];
}

export function getTableIndices(data, filteredMonth) {
  if (filteredMonth != null) {
    return [filteredMonth];
  }
  return data.elektrik
    .map((_, i) => i)
    .filter((i) => data.elektrik[i] > 0 || data.su[i] > 0 || data.gaz[i] > 0);
}
