/**
 * Bağış verileri — kaynak: bagis.js
 */

export const donations = [
  {
    ad: 'Mezunlar Derneği Burs Fonu',
    tur: 'Nakdi',
    yil: 2026,
    sayi: 48,
    miktar: 2400000,
  },
  {
    ad: 'Vakıf Eğitim Destek Bağışı',
    tur: 'Nakdi',
    yil: 2026,
    sayi: 32,
    miktar: 1850000,
  },
  {
    ad: 'Laboratuvar Ekipman Bağışı',
    tur: 'Ayni',
    yil: 2026,
    sayi: 12,
    miktar: 960000,
  },
  {
    ad: 'Kütüphane Kitap Bağışı',
    tur: 'Ayni',
    yil: 2025,
    sayi: 85,
    miktar: 420000,
  },
  {
    ad: 'Kampüs Ağaçlandırma',
    tur: 'Proje',
    yil: 2025,
    sayi: 18,
    miktar: 310000,
  },
  {
    ad: 'Öğrenci Yemek Destek Fonu',
    tur: 'Nakdi',
    yil: 2025,
    sayi: 56,
    miktar: 1680000,
  },
  {
    ad: 'Spor Salonu Yenileme',
    tur: 'Proje',
    yil: 2024,
    sayi: 9,
    miktar: 2750000,
  },
  {
    ad: 'Uluslararası Öğrenci Bursu',
    tur: 'Nakdi',
    yil: 2024,
    sayi: 24,
    miktar: 1440000,
  },
  {
    ad: 'Bilgisayar Laboratuvarı',
    tur: 'Ayni',
    yil: 2024,
    sayi: 6,
    miktar: 1980000,
  },
  {
    ad: 'Acil Öğrenci Destek Fonu',
    tur: 'Nakdi',
    yil: 2023,
    sayi: 41,
    miktar: 820000,
  },
  {
    ad: 'Kültür Merkezi Destek',
    tur: 'Proje',
    yil: 2023,
    sayi: 14,
    miktar: 1250000,
  },
  {
    ad: 'Araştırma Burs Fonu',
    tur: 'Nakdi',
    yil: 2023,
    sayi: 28,
    miktar: 1120000,
  },
];

export const yearlyIncome = [
  { year: 2021, amount: 4200000 },
  { year: 2022, amount: 5850000 },
  { year: 2023, amount: 3190000 },
  { year: 2024, amount: 6170000 },
  { year: 2025, amount: 2410000 },
  { year: 2026, amount: 5210000 },
];

export const YEARLY_BAR_COLORS = [
  '#6366f1',
  '#10b981',
  '#f59e0b',
  '#06b6d4',
  '#a855f7',
  '#f43f5e',
];

export const typeConfig = {
  Nakdi: { color: '#10b981', icon: 'fa-coins', sub: 'Nakit bağışlar' },
  Ayni: { color: '#6366f1', icon: 'fa-box-open', sub: 'Mal / ekipman' },
  Proje: { color: '#f59e0b', icon: 'fa-diagram-project', sub: 'Proje destekleri' },
};

export function fmt(n) {
  return Number(n).toLocaleString('tr-TR');
}

export function fmtCurrency(n) {
  return `${fmt(n)} ₺`;
}

export function getDonationKpis() {
  const totalCount = donations.reduce((s, b) => s + b.sayi, 0);
  const totalAmount = donations.reduce((s, b) => s + b.miktar, 0);
  const year2026 = donations
    .filter((b) => b.yil === 2026)
    .reduce((s, b) => s + b.miktar, 0);
  const avgAmount = totalCount ? Math.round(totalAmount / totalCount) : 0;

  return {
    totalCount,
    totalAmount,
    year2026,
    avgAmount,
  };
}

export function getTypeMap() {
  const typeMap = {};
  donations.forEach((b) => {
    if (!typeMap[b.tur]) typeMap[b.tur] = { sayi: 0, miktar: 0 };
    typeMap[b.tur].sayi += b.sayi;
    typeMap[b.tur].miktar += b.miktar;
  });
  return typeMap;
}

export function getUniqueYears() {
  return [...new Set(donations.map((b) => b.yil))].sort((a, b) => b - a);
}

export function filterDonations(filters) {
  const { name, tur, yil, minAmount } = filters;
  const nameLower = name.trim().toLowerCase();

  return donations.filter((b) => {
    const nameOk = !nameLower || b.ad.toLowerCase().includes(nameLower);
    const turOk = !tur || b.tur === tur;
    const yilOk = !yil || String(b.yil) === yil;
    const minOk =
      minAmount == null || Number.isNaN(minAmount) || b.miktar >= minAmount;
    return nameOk && turOk && yilOk && minOk;
  });
}
