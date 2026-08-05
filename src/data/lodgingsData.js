/**
 * Lojman verileri — kaynak: lojman.js
 */

export const lodgings = [
  { ad: 'Güney Kampüs Lojmanı A Blok', kampus: 'Güney Kampüs', tip: 'Akademik Personel', kapasite: 48, dolu: 42 },
  { ad: 'Güney Kampüs Lojmanı B Blok', kampus: 'Güney Kampüs', tip: 'Akademik Personel', kapasite: 36, dolu: 30 },
  { ad: 'Güney Kampüs İdari Lojmanı', kampus: 'Güney Kampüs', tip: 'İdari Personel', kapasite: 24, dolu: 18 },
  { ad: 'Kuzey Kampüs Profesör Lojmanı', kampus: 'Kuzey Kampüs', tip: 'Akademik Personel', kapasite: 60, dolu: 55 },
  { ad: 'Kuzey Kampüs Araştırmacı Blok', kampus: 'Kuzey Kampüs', tip: 'Araştırma Görevlisi', kapasite: 40, dolu: 32 },
  { ad: 'Kuzey Kampüs İdari Blok', kampus: 'Kuzey Kampüs', tip: 'İdari Personel', kapasite: 20, dolu: 14 },
  { ad: 'Uçaksavar Akademik Lojman', kampus: 'Uçaksavar', tip: 'Akademik Personel', kapasite: 72, dolu: 64 },
  { ad: 'Uçaksavar Araştırmacı Evi', kampus: 'Uçaksavar', tip: 'Araştırma Görevlisi', kapasite: 30, dolu: 22 },
  { ad: 'Uçaksavar Destek Lojmanı', kampus: 'Uçaksavar', tip: 'Destek Personeli', kapasite: 16, dolu: 12 },
  { ad: 'Hisar Kampüs Lojmanı', kampus: 'Hisar Kampüs', tip: 'Akademik Personel', kapasite: 32, dolu: 26 },
  { ad: 'Hisar İdari Lojmanı', kampus: 'Hisar Kampüs', tip: 'İdari Personel', kapasite: 12, dolu: 8 },
  { ad: 'Kandilli Lojmanı', kampus: 'Kandilli', tip: 'Akademik Personel', kapasite: 18, dolu: 15 },
  { ad: 'Bebek Misafir Lojmanı', kampus: 'Bebek', tip: 'Misafir Öğretim Üyesi', kapasite: 10, dolu: 6 },
];

export const TIP_CONFIG = {
  'Akademik Personel': { ico: 'fa-user-tie', color: '#6366f1', pillClass: 'pill-akademik' },
  'İdari Personel': { ico: 'fa-users-gear', color: '#10b981', pillClass: 'pill-idari' },
  'Araştırma Görevlisi': { ico: 'fa-flask', color: '#f59e0b', pillClass: 'pill-arastirma' },
  'Destek Personeli': { ico: 'fa-screwdriver-wrench', color: '#06b6d4', pillClass: 'pill-destek' },
  'Misafir Öğretim Üyesi': { ico: 'fa-plane-arrival', color: '#a855f7', pillClass: 'pill-misafir' },
};

export const PALETTE = ['#6366f1', '#10b981', '#f59e0b', '#06b6d4', '#a855f7', '#f43f5e'];

export function fmt(n) {
  return Number(n).toLocaleString('tr-TR');
}

export function getTipMap(items = lodgings) {
  const tipMap = {};
  items.forEach((l) => {
    if (!tipMap[l.tip]) tipMap[l.tip] = { kapasite: 0, dolu: 0 };
    tipMap[l.tip].kapasite += l.kapasite;
    tipMap[l.tip].dolu += l.dolu;
  });
  return tipMap;
}

export function getTipLabels(items = lodgings) {
  return Object.keys(getTipMap(items));
}

export function getLodgingKpis(items = lodgings) {
  const totalLojman = items.length;
  const totalKapasite = items.reduce((s, l) => s + l.kapasite, 0);
  const totalDolu = items.reduce((s, l) => s + l.dolu, 0);
  const totalBos = totalKapasite - totalDolu;
  const genelPct = totalKapasite ? Math.round((totalDolu / totalKapasite) * 100) : 0;

  return {
    totalLojman,
    totalKapasite,
    totalDolu,
    totalBos,
    genelPct,
    bosPct: 100 - genelPct,
  };
}

export function pctClass(pct) {
  if (pct >= 90) return 'bar-danger';
  if (pct >= 70) return 'bar-warning';
  return 'bar-ok';
}

export function getTipConfig(tip, index = 0) {
  return TIP_CONFIG[tip] || { ico: 'fa-user', color: PALETTE[index % PALETTE.length], pillClass: '' };
}

export function getOccupancyPct(dolu, kapasite) {
  return kapasite ? Math.round((dolu / kapasite) * 100) : 0;
}
