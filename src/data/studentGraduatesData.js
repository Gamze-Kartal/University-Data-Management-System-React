/**
 * Mezun sayıları — kaynak: mezun.js
 */

export const LEVEL_COLORS = {
  Önlisans: '#06b6d4',
  Lisans: '#6366f1',
  'Yüksek Lisans': '#f59e0b',
  Doktora: '#10b981',
};

export const LEVELS = Object.keys(LEVEL_COLORS);

/** Yıllık mezun (derece bazlı) — son 3 yıl */
export const yearlyByLevel = {
  2024: { Önlisans: 186, Lisans: 2140, 'Yüksek Lisans': 920, Doktora: 148 },
  2025: { Önlisans: 198, Lisans: 2285, 'Yüksek Lisans': 975, Doktora: 162 },
  2026: { Önlisans: 172, Lisans: 2010, 'Yüksek Lisans': 840, Doktora: 135 },
};

export const GRADUATE_YEARS = [2024, 2025, 2026];

/** Tarihsel toplam (tüm yıllar) — KPI için */
export const allTimeByLevel = {
  Önlisans: 4200,
  Lisans: 48500,
  'Yüksek Lisans': 18200,
  Doktora: 3850,
};

export const faculties = [
  { ad: 'Fen-Edebiyat Fakültesi', y2024: 620, y2025: 655, y2026: 580, doktora: 42 },
  { ad: 'Mühendislik Fakültesi', y2024: 980, y2025: 1040, y2026: 910, doktora: 58 },
  { ad: 'İktisadi ve İdari Bilimler', y2024: 540, y2025: 575, y2026: 510, doktora: 28 },
  { ad: 'Eğitim Fakültesi', y2024: 310, y2025: 335, y2026: 295, doktora: 18 },
  { ad: 'Hukuk Fakültesi', y2024: 220, y2025: 235, y2026: 210, doktora: 12 },
  { ad: 'İletişim Fakültesi', y2024: 185, y2025: 198, y2026: 175, doktora: 8 },
  { ad: 'Mimarlık Fakültesi', y2024: 165, y2025: 178, y2026: 155, doktora: 14 },
  { ad: 'Uygulamalı Bilimler', y2024: 374, y2025: 404, y2026: 322, doktora: 9 },
];

export function fmt(n) {
  return Number(n).toLocaleString('tr-TR');
}

export function yearTotal(year) {
  const data = yearlyByLevel[year];
  return Object.values(data).reduce((sum, value) => sum + value, 0);
}

export function getGraduateKpis() {
  const son3Toplam = GRADUATE_YEARS.reduce((sum, year) => sum + yearTotal(year), 0);
  const toplamMezun = Object.values(allTimeByLevel).reduce(
    (sum, value) => sum + value,
    0,
  );

  return {
    toplamMezun,
    doktoraToplam: allTimeByLevel.Doktora,
    son3Toplam,
    buYil: yearTotal(2026),
    son3Sub: '2024–2026',
  };
}

export function getLevelTotals() {
  const totals = {};
  LEVELS.forEach((level) => {
    totals[level] = GRADUATE_YEARS.reduce(
      (sum, year) => sum + yearlyByLevel[year][level],
      0,
    );
  });
  return totals;
}

export function getFacultyRowTotal(faculty) {
  return faculty.y2024 + faculty.y2025 + faculty.y2026;
}
