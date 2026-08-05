/**
 * Varlıklar — kaynak: varliklar.js
 */

export const tasinmazlar = [
  { ad: 'Güney Kampüs Ana Bina', tur: 'Eğitim', kampus: 'Güney', alan: 48500, durum: 'Aktif' },
  { ad: 'Kuzey Kampüs Kompleksi', tur: 'Eğitim', kampus: 'Kuzey', alan: 36200, durum: 'Aktif' },
  { ad: 'Kütüphane Binası', tur: 'Kültür', kampus: 'Güney', alan: 12400, durum: 'Aktif' },
  { ad: 'Spor Kompleksi', tur: 'Spor', kampus: 'Güney', alan: 9800, durum: 'Aktif' },
  { ad: 'Lojman Blokları', tur: 'Konut', kampus: 'Hisarüstü', alan: 15600, durum: 'Aktif' },
  { ad: 'Yurt Binaları', tur: 'Konut', kampus: 'Kuzey', alan: 22100, durum: 'Aktif' },
  { ad: 'Teknopark Binası', tur: 'Araştırma', kampus: 'Kuzey', alan: 8700, durum: 'Aktif' },
  { ad: 'Eski Depo Binası', tur: 'Depo', kampus: 'Hisarüstü', alan: 2100, durum: 'Bakımda' },
];

export const kampusAlan = [
  { kampus: 'Güney', kapali: 82000, acik: 145000 },
  { kampus: 'Kuzey', kapali: 64000, acik: 98000 },
  { kampus: 'Hisarüstü', kapali: 28000, acik: 42000 },
  { kampus: 'Kandilli', kapali: 15000, acik: 35000 },
];

export const metrekareKullanim = [
  { ad: 'Eğitim Alanı', m2: 72000, color: '#6366f1' },
  { ad: 'Araştırma / Lab', m2: 18500, color: '#06b6d4' },
  { ad: 'İdari Alan', m2: 12400, color: '#f59e0b' },
  { ad: 'Sosyal Alan', m2: 9800, color: '#10b981' },
  { ad: 'Spor Alanı', m2: 11200, color: '#ec4899' },
  { ad: 'Depo / Teknik', m2: 6400, color: '#8b5cf6' },
];

export const laboratuvarlar = [
  { ad: 'Kimya Laboratuvarı A', fakulte: 'Fen-Edebiyat', kapasite: 40, alan: 180, durum: 'Aktif' },
  { ad: 'Fizik Laboratuvarı', fakulte: 'Fen-Edebiyat', kapasite: 32, alan: 160, durum: 'Aktif' },
  { ad: 'Biyoloji Laboratuvarı', fakulte: 'Fen-Edebiyat', kapasite: 36, alan: 175, durum: 'Aktif' },
  { ad: 'Makine Atölyesi', fakulte: 'Mühendislik', kapasite: 48, alan: 320, durum: 'Aktif' },
  { ad: 'Elektrik-Elektronik Lab', fakulte: 'Mühendislik', kapasite: 40, alan: 210, durum: 'Aktif' },
  { ad: 'Bilgisayar Lab 1', fakulte: 'Mühendislik', kapasite: 60, alan: 240, durum: 'Aktif' },
  { ad: 'Bilgisayar Lab 2', fakulte: 'Mühendislik', kapasite: 60, alan: 240, durum: 'Bakımda' },
  { ad: 'İktisat Simülasyon Lab', fakulte: 'İktisadi ve İdari Bilimler', kapasite: 45, alan: 150, durum: 'Aktif' },
  { ad: 'Medya Stüdyosu', fakulte: 'İletişim', kapasite: 28, alan: 200, durum: 'Aktif' },
  { ad: 'Dil Labı', fakulte: 'Eğitim', kapasite: 35, alan: 120, durum: 'Aktif' },
  { ad: 'Mimarlık Modelleme', fakulte: 'Mimarlık', kapasite: 30, alan: 280, durum: 'Aktif' },
  { ad: 'Nanoteknoloji Lab', fakulte: 'Mühendislik', kapasite: 16, alan: 95, durum: 'Aktif' },
];

export const TUR_COLORS = {
  Eğitim: '#6366f1',
  Kültür: '#f59e0b',
  Spor: '#10b981',
  Konut: '#06b6d4',
  Araştırma: '#8b5cf6',
  Depo: '#94a3b8',
};

export function fmt(n) {
  return Number(n).toLocaleString('tr-TR');
}

export function fmtM2(n) {
  return `${fmt(n)} m²`;
}

export function getAssetKpis() {
  const toplamKapali = kampusAlan.reduce((sum, item) => sum + item.kapali, 0);
  const toplamAcik = kampusAlan.reduce((sum, item) => sum + item.acik, 0);
  const aktifLab = laboratuvarlar.filter((lab) => lab.durum === 'Aktif').length;

  return {
    tasinmazSayisi: tasinmazlar.length,
    toplamKapali,
    toplamAcik,
    aktifLab,
  };
}

export function getTasinmazByTur() {
  const byTur = {};
  tasinmazlar.forEach((item) => {
    byTur[item.tur] = (byTur[item.tur] || 0) + 1;
  });
  return byTur;
}

export function getFacultyOptions() {
  return [...new Set(laboratuvarlar.map((lab) => lab.fakulte))].sort((a, b) =>
    a.localeCompare(b, 'tr'),
  );
}

export function filterLaboratories(faculty) {
  if (!faculty) return laboratuvarlar;
  return laboratuvarlar.filter((lab) => lab.fakulte === faculty);
}

export function getMetrekareTotal() {
  return metrekareKullanim.reduce((sum, item) => sum + item.m2, 0);
}
