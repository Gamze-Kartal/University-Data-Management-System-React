/**
 * Yurt Verileri — kaynak: yurt.js
 */

export const yurtlar = [
  { ad: 'Güney Kampüs A Yurdu', kampus: 'Güney Kampüs', kapasite: 480, dolu: 432 },
  { ad: 'Güney Kampüs B Yurdu', kampus: 'Güney Kampüs', kapasite: 360, dolu: 298 },
  { ad: 'Güney Kampüs C Yurdu', kampus: 'Güney Kampüs', kapasite: 240, dolu: 215 },
  { ad: 'Kuzey Kampüs 1 Yurdu', kampus: 'Kuzey Kampüs', kapasite: 520, dolu: 468 },
  { ad: 'Kuzey Kampüs 2 Yurdu', kampus: 'Kuzey Kampüs', kapasite: 400, dolu: 310 },
  { ad: 'Kuzey Kampüs 3 Yurdu', kampus: 'Kuzey Kampüs', kapasite: 200, dolu: 188 },
  { ad: 'Uçaksavar Yurdu', kampus: 'Uçaksavar', kapasite: 600, dolu: 524 },
  { ad: 'Uçaksavar Lisansüstü', kampus: 'Uçaksavar', kapasite: 180, dolu: 142 },
  { ad: 'Hisar Kampüs Yurdu', kampus: 'Hisar Kampüs', kapasite: 320, dolu: 247 },
  { ad: 'Hisar Yüksek Lisans', kampus: 'Hisar Kampüs', kapasite: 120, dolu: 88 },
  { ad: 'Kandilli Yurdu', kampus: 'Kandilli', kapasite: 140, dolu: 119 },
  { ad: 'Bebek Yurdu', kampus: 'Bebek', kapasite: 100, dolu: 74 },
];

export const CAMPUS_PALETTE = [
  '#6366f1',
  '#10b981',
  '#f59e0b',
  '#06b6d4',
  '#a855f7',
  '#f43f5e',
  '#3b82f6',
  '#84cc16',
];

export function fmt(n) {
  return Number(n).toLocaleString('tr-TR');
}

export function getDormitoryKpis(data = yurtlar) {
  const totalYurt = data.length;
  const totalKapasite = data.reduce((s, y) => s + y.kapasite, 0);
  const totalDolu = data.reduce((s, y) => s + y.dolu, 0);
  const totalBos = totalKapasite - totalDolu;
  const genelPct = Math.round((totalDolu / totalKapasite) * 100);

  return {
    totalYurt,
    totalKapasite,
    totalDolu,
    totalBos,
    genelPct,
  };
}

export function getKampusMap(data = yurtlar) {
  const kampusMap = {};
  data.forEach((y) => {
    if (!kampusMap[y.kampus]) kampusMap[y.kampus] = { kapasite: 0, dolu: 0 };
    kampusMap[y.kampus].kapasite += y.kapasite;
    kampusMap[y.kampus].dolu += y.dolu;
  });
  return kampusMap;
}

export function getKampusOptions(data = yurtlar) {
  return [...new Set(data.map((y) => y.kampus))].sort();
}

export function pctClass(pct) {
  if (pct >= 90) return 'bar-danger';
  if (pct >= 70) return 'bar-warning';
  return 'bar-ok';
}

export function getOccupancyPct(yurt) {
  return Math.round((yurt.dolu / yurt.kapasite) * 100);
}

export function filterDormitories(data, kampus) {
  return data.filter((y) => !kampus || y.kampus === kampus);
}
