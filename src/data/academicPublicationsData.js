/**
 * Akademik Yayınlar — kaynak: akademik-yayinlar.js
 */

export const publicationYears = ['2021', '2022', '2023', '2024', '2025'];

export const yearlyPublications = {
  makale: [1670, 1520, 990, 1000, 1020],
  kitap: [660, 620, 450, 480, 490],
  bildiri: [770, 710, 710, 810, 880],
  proje: [270, 280, 310, 280, 280],
  arastirma: [90, 100, 210, 280, 330],
};

export const publicationTypeMeta = {
  makale: { title: 'Makale', color: '#1e3a8a' },
  kitap: { title: 'Kitap', color: '#60a5fa' },
  bildiri: { title: 'Bildiri', color: '#78716c' },
  proje: { title: 'Proje', color: '#7c3aed' },
  arastirma: { title: 'Araştırma', color: '#ef4444' },
};

export const publicationTypeOrder = [
  'makale',
  'kitap',
  'bildiri',
  'proje',
  'arastirma',
];

export const facultyPublications = [
  {
    name: 'Mühendislik Fakültesi',
    makale: 1480,
    kitap: 420,
    bildiri: 910,
    proje: 360,
    arastirma: 240,
    depts: [
      { name: 'Bilgisayar Mühendisliği', makale: 420, kitap: 90, bildiri: 260, proje: 110, arastirma: 70 },
      { name: 'Elektrik-Elektronik Mühendisliği', makale: 380, kitap: 85, bildiri: 220, proje: 95, arastirma: 55 },
      { name: 'Endüstri Mühendisliği', makale: 340, kitap: 110, bildiri: 210, proje: 80, arastirma: 60 },
      { name: 'Makine Mühendisliği', makale: 340, kitap: 135, bildiri: 220, proje: 75, arastirma: 55 },
    ],
  },
  {
    name: 'Fen-Edebiyat Fakültesi',
    makale: 1260,
    kitap: 610,
    bildiri: 780,
    proje: 220,
    arastirma: 210,
    depts: [
      { name: 'Matematik', makale: 310, kitap: 140, bildiri: 180, proje: 50, arastirma: 45 },
      { name: 'Fizik', makale: 290, kitap: 95, bildiri: 170, proje: 55, arastirma: 50 },
      { name: 'Kimya', makale: 330, kitap: 120, bildiri: 200, proje: 60, arastirma: 55 },
      { name: 'Türk Dili ve Edebiyatı', makale: 330, kitap: 255, bildiri: 230, proje: 55, arastirma: 60 },
    ],
  },
  {
    name: 'İktisadi ve İdari Bilimler Fakültesi',
    makale: 1120,
    kitap: 540,
    bildiri: 690,
    proje: 250,
    arastirma: 180,
    depts: [
      { name: 'İşletme', makale: 320, kitap: 160, bildiri: 190, proje: 70, arastirma: 50 },
      { name: 'İktisat', makale: 300, kitap: 150, bildiri: 180, proje: 65, arastirma: 45 },
      { name: 'Uluslararası İlişkiler', makale: 260, kitap: 120, bildiri: 170, proje: 60, arastirma: 45 },
      { name: 'Siyaset Bilimi', makale: 240, kitap: 110, bildiri: 150, proje: 55, arastirma: 40 },
    ],
  },
  {
    name: 'Eğitim Fakültesi',
    makale: 980,
    kitap: 480,
    bildiri: 620,
    proje: 210,
    arastirma: 160,
    depts: [
      { name: 'Eğitim Bilimleri', makale: 280, kitap: 150, bildiri: 180, proje: 60, arastirma: 45 },
      { name: 'İngilizce Öğretmenliği', makale: 250, kitap: 120, bildiri: 160, proje: 55, arastirma: 40 },
      { name: 'Matematik Öğretmenliği', makale: 230, kitap: 100, bildiri: 140, proje: 50, arastirma: 40 },
      { name: 'Okul Öncesi Öğretmenliği', makale: 220, kitap: 110, bildiri: 140, proje: 45, arastirma: 35 },
    ],
  },
  {
    name: 'Tıp Fakültesi',
    makale: 860,
    kitap: 350,
    bildiri: 520,
    proje: 240,
    arastirma: 140,
    depts: [
      { name: 'Temel Tıp Bilimleri', makale: 320, kitap: 120, bildiri: 180, proje: 90, arastirma: 50 },
      { name: 'Dahili Tıp Bilimleri', makale: 280, kitap: 110, bildiri: 170, proje: 80, arastirma: 45 },
      { name: 'Cerrahi Tıp Bilimleri', makale: 260, kitap: 120, bildiri: 170, proje: 70, arastirma: 45 },
    ],
  },
  {
    name: 'Hukuk Fakültesi',
    makale: 500,
    kitap: 300,
    bildiri: 360,
    proje: 140,
    arastirma: 80,
    depts: [
      { name: 'Kamu Hukuku', makale: 260, kitap: 160, bildiri: 190, proje: 70, arastirma: 40 },
      { name: 'Özel Hukuk', makale: 240, kitap: 140, bildiri: 170, proje: 70, arastirma: 40 },
    ],
  },
];

export function sum(arr) {
  return arr.reduce((a, b) => a + b, 0);
}

export function fmt(n) {
  return Number(n).toLocaleString('tr-TR');
}

export function rowTotal(row) {
  return row.makale + row.kitap + row.bildiri + row.proje + row.arastirma;
}

export function getTypeTotals() {
  return publicationTypeOrder.reduce((acc, type) => {
    acc[type] = sum(yearlyPublications[type]);
    return acc;
  }, {});
}

export function getRankedFacultiesByType(type) {
  return facultyPublications
    .map((f) => ({ name: f.name, value: f[type] }))
    .sort((a, b) => b.value - a.value);
}
