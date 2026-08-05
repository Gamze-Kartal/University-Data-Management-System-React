/**
 * İdari ve Mali Veriler — kaynak: idari-mali.js
 */

export const yearlyData = {
  2024: {
    borc: [
      { ad: 'Tedarikçi borçları', kategori: 'Ticari', tutar: 4200000, vade: '2024-06-30', durum: 'Ödendi' },
      { ad: 'Kamu borçları', kategori: 'Kamu', tutar: 1850000, vade: '2024-12-15', durum: 'Ödendi' },
      { ad: 'Kredi taksiti', kategori: 'Finansman', tutar: 2500000, vade: '2024-09-01', durum: 'Ödendi' },
      { ad: 'Sözleşme yükümlülüğü', kategori: 'Sözleşme', tutar: 980000, vade: '2024-11-20', durum: 'Ödendi' },
    ],
    alacak: [
      { ad: 'Öğrenci alacakları', kategori: 'Eğitim', tutar: 3100000, vade: '2024-08-31', durum: 'Tahsil edildi' },
      { ad: 'Kira alacakları', kategori: 'Mülkiyet', tutar: 1750000, vade: '2024-07-15', durum: 'Tahsil edildi' },
      { ad: 'Proje alacakları', kategori: 'Proje', tutar: 4200000, vade: '2024-10-01', durum: 'Tahsil edildi' },
      { ad: 'Diğer alacaklar', kategori: 'Diğer', tutar: 640000, vade: '2024-12-31', durum: 'Tahsil edildi' },
    ],
  },
  2025: {
    borc: [
      { ad: 'Tedarikçi borçları', kategori: 'Ticari', tutar: 5100000, vade: '2025-05-30', durum: 'Ödendi' },
      { ad: 'Kamu borçları', kategori: 'Kamu', tutar: 2100000, vade: '2025-11-15', durum: 'Ödendi' },
      { ad: 'Kredi taksiti', kategori: 'Finansman', tutar: 2800000, vade: '2025-08-01', durum: 'Ödendi' },
      { ad: 'Sözleşme yükümlülüğü', kategori: 'Sözleşme', tutar: 1200000, vade: '2025-12-20', durum: 'Açık' },
    ],
    alacak: [
      { ad: 'Öğrenci alacakları', kategori: 'Eğitim', tutar: 3600000, vade: '2025-09-30', durum: 'Tahsil edildi' },
      { ad: 'Kira alacakları', kategori: 'Mülkiyet', tutar: 2100000, vade: '2025-06-15', durum: 'Tahsil edildi' },
      { ad: 'Proje alacakları', kategori: 'Proje', tutar: 4800000, vade: '2025-11-01', durum: 'Açık' },
      { ad: 'Diğer alacaklar', kategori: 'Diğer', tutar: 720000, vade: '2025-12-31', durum: 'Açık' },
    ],
  },
  2026: {
    borc: [
      { ad: 'Tedarikçi borçları', kategori: 'Ticari', tutar: 3800000, vade: '2026-04-30', durum: 'Açık' },
      { ad: 'Kamu borçları', kategori: 'Kamu', tutar: 1450000, vade: '2026-09-15', durum: 'Açık' },
      { ad: 'Kredi taksiti', kategori: 'Finansman', tutar: 2200000, vade: '2026-07-01', durum: 'Açık' },
      { ad: 'Sözleşme yükümlülüğü', kategori: 'Sözleşme', tutar: 860000, vade: '2026-10-20', durum: 'Açık' },
    ],
    alacak: [
      { ad: 'Öğrenci alacakları', kategori: 'Eğitim', tutar: 2900000, vade: '2026-06-30', durum: 'Açık' },
      { ad: 'Kira alacakları', kategori: 'Mülkiyet', tutar: 1580000, vade: '2026-05-15', durum: 'Açık' },
      { ad: 'Proje alacakları', kategori: 'Proje', tutar: 3500000, vade: '2026-08-01', durum: 'Açık' },
      { ad: 'Diğer alacaklar', kategori: 'Diğer', tutar: 510000, vade: '2026-12-31', durum: 'Açık' },
    ],
  },
};

export const ADMIN_FINANCE_YEARS = [2026, 2025, 2024];

export const BORC_CHART_COLORS = ['#f59e0b', '#ef4444', '#8b5cf6', '#64748b'];
export const ALACAK_CHART_COLORS = ['#10b981', '#06b6d4', '#6366f1', '#84cc16'];

export function fmt(n) {
  return n.toLocaleString('tr-TR') + ' ₺';
}

export function formatDate(iso) {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}

export function sum(arr) {
  return arr.reduce((s, x) => s + x.tutar, 0);
}

export function groupByKat(arr) {
  const map = {};
  arr.forEach((x) => {
    map[x.kategori] = (map[x.kategori] || 0) + x.tutar;
  });
  return map;
}

export function allRecords(year) {
  const d = yearlyData[year];
  return [
    ...d.borc.map((x) => ({ ...x, tip: 'Borç' })),
    ...d.alacak.map((x) => ({ ...x, tip: 'Alacak' })),
  ];
}

export function filterRecords(records, filterTip) {
  return records.filter((r) => !filterTip || r.tip === filterTip);
}

export function getKpis(year) {
  const d = yearlyData[year];
  const toplamBorc = sum(d.borc);
  const toplamAlacak = sum(d.alacak);

  return {
    toplamBorc,
    toplamAlacak,
    net: toplamAlacak - toplamBorc,
    kayitSayisi: d.borc.length + d.alacak.length,
  };
}

export function getBorcChartData(year) {
  const map = groupByKat(yearlyData[year].borc);
  return {
    labels: Object.keys(map),
    values: Object.values(map),
  };
}

export function getAlacakChartData(year) {
  const map = groupByKat(yearlyData[year].alacak);
  return {
    labels: Object.keys(map),
    values: Object.values(map),
  };
}
