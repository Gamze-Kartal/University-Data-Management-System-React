/**
 * Burs Verileri — kaynak: burs.js
 */

export const burslar = [
  {
    id: 'BRS-001',
    ad: 'TÜBİTAK Araştırma Bursu',
    kategori: 'Nakdi Burs',
    kurum: 'TÜBİTAK',
    baslangic: '01.09.2024',
    bitis: '31.08.2026',
    ogrenciSayisi: 85,
    toplamMiktar: 2550000,
    aylikMiktar: 3000,
    aciklama: 'Lisansüstü öğrencilere yönelik TÜBİTAK 2210 bursu.',
  },
  {
    id: 'BRS-002',
    ad: 'Devlet Yurt Bursu',
    kategori: 'Yurt Bursu',
    kurum: 'KYK (Kredi Yurtlar Kurumu)',
    baslangic: '01.10.2024',
    bitis: '30.06.2025',
    ogrenciSayisi: 240,
    toplamMiktar: 2160000,
    aylikMiktar: 1000,
    aciklama: 'KYK yurt bursundan faydalanan lisans öğrencileri.',
  },
  {
    id: 'BRS-003',
    ad: 'Üniversite Başarı Bursu',
    kategori: 'Nakdi Burs',
    kurum: 'Boğaziçi Üniversitesi',
    baslangic: '01.09.2024',
    bitis: '31.08.2025',
    ogrenciSayisi: 120,
    toplamMiktar: 1440000,
    aylikMiktar: 2000,
    aciklama: 'Akademik başarıya göre verilen üniversite iç bursu.',
  },
  {
    id: 'BRS-004',
    ad: 'Yemek Kart Bursu',
    kategori: 'Yemek Bursu',
    kurum: 'Boğaziçi Üniversitesi',
    baslangic: '01.10.2024',
    bitis: '30.06.2025',
    ogrenciSayisi: 380,
    toplamMiktar: 1026000,
    aylikMiktar: 450,
    aciklama: 'İhtiyaç sahibi öğrencilere verilen yemek destek kartı.',
  },
  {
    id: 'BRS-005',
    ad: 'Vakıf Eğitim Bursu',
    kategori: 'Nakdi Burs',
    kurum: 'Eğitim Vakfı',
    baslangic: '01.09.2024',
    bitis: '31.08.2026',
    ogrenciSayisi: 60,
    toplamMiktar: 720000,
    aylikMiktar: 1500,
    aciklama: 'Eğitim vakfı tarafından ihtiyaç bazlı sağlanan burs.',
  },
  {
    id: 'BRS-006',
    ad: 'Erasmus+ Hareketlilik Bursu',
    kategori: 'Nakdi Burs',
    kurum: 'Avrupa Birliği / Erasmus+',
    baslangic: '01.02.2025',
    bitis: '31.07.2025',
    ogrenciSayisi: 45,
    toplamMiktar: 1350000,
    aylikMiktar: 900,
    aciklama: 'Yurt dışı değişim programı kapsamında aylık hareketlilik desteği.',
  },
  {
    id: 'BRS-007',
    ad: 'KYK Öğrenim Kredisi',
    kategori: 'Nakdi Burs',
    kurum: 'KYK (Kredi Yurtlar Kurumu)',
    baslangic: '01.10.2024',
    bitis: '30.06.2025',
    ogrenciSayisi: 510,
    toplamMiktar: 3570000,
    aylikMiktar: 700,
    aciklama: 'Tüm lisans öğrencilerine açık KYK öğrenim kredisi.',
  },
  {
    id: 'BRS-008',
    ad: 'Yurt Ücreti Destek Bursu',
    kategori: 'Yurt Bursu',
    kurum: 'Sosyal Hizmetler Birimi',
    baslangic: '01.10.2024',
    bitis: '30.06.2025',
    ogrenciSayisi: 95,
    toplamMiktar: 855000,
    aylikMiktar: 1500,
    aciklama: 'İhtiyaç sahibi öğrencilerin yurt ücretinin üniversite tarafından karşılanması.',
  },
  {
    id: 'BRS-009',
    ad: 'Ücretsiz Yemek Bursu',
    kategori: 'Yemek Bursu',
    kurum: 'Sosyal Hizmetler Birimi',
    baslangic: '01.10.2024',
    bitis: '30.06.2025',
    ogrenciSayisi: 210,
    toplamMiktar: 630000,
    aylikMiktar: 500,
    aciklama: 'Sosyal destek kapsamında ücretsiz yemek hakkı sağlanması.',
  },
  {
    id: 'BRS-010',
    ad: 'Sanayi İşbirliği Bursu',
    kategori: 'Nakdi Burs',
    kurum: 'Türk Teknoloji Takımı Vakfı (T3)',
    baslangic: '01.09.2024',
    bitis: '31.08.2026',
    ogrenciSayisi: 30,
    toplamMiktar: 900000,
    aylikMiktar: 2500,
    aciklama: 'Teknoloji alanında çalışan lisansüstü öğrencilere T3 Vakfı bursu.',
  },
];

export const KATEGORI_ICONS = {
  'Nakdi Burs': 'fa-coins',
  'Yemek Bursu': 'fa-utensils',
  'Yurt Bursu': 'fa-building',
};

export const KATEGORI_BADGE_CLASS = {
  'Nakdi Burs': 'badge-nakdi',
  'Yemek Bursu': 'badge-yemek',
  'Yurt Bursu': 'badge-yurt',
};

export const KATEGORI_KEYS = ['Yemek Bursu', 'Nakdi Burs', 'Yurt Bursu'];

export const BAR_COLORS = [
  'rgba(99,102,241,0.75)',
  'rgba(16,185,129,0.75)',
  'rgba(245,158,11,0.75)',
  'rgba(6,182,212,0.75)',
  'rgba(168,85,247,0.75)',
  'rgba(244,63,94,0.75)',
  'rgba(59,130,246,0.75)',
  'rgba(234,179,8,0.75)',
  'rgba(20,184,166,0.75)',
];

export const CAT_COLORS = [
  'rgba(16,185,129,0.85)',
  'rgba(245,158,11,0.85)',
  'rgba(99,102,241,0.85)',
];

const DEMO_TODAY = new Date(2025, 5, 1);

export function fmt(n) {
  return `${Number(n).toLocaleString('tr-TR')} ₺`;
}

export function fmtCount(n) {
  return Number(n).toLocaleString('tr-TR');
}

function parseDate(str) {
  const [d, m, y] = str.split('.').map(Number);
  return new Date(y, m - 1, d);
}

export function getScholarshipKpis(data = burslar) {
  const totalStudents = data.reduce((s, b) => s + b.ogrenciSayisi, 0);

  const paidAmount = data.reduce((s, b) => {
    const start = parseDate(b.baslangic);
    const months = Math.max(
      0,
      (DEMO_TODAY.getFullYear() - start.getFullYear()) * 12
        + DEMO_TODAY.getMonth() - start.getMonth(),
    );
    return s + b.aylikMiktar * b.ogrenciSayisi * months;
  }, 0);

  const yearEndAmount = data.reduce((s, b) => {
    const start = parseDate(b.baslangic);
    const end = parseDate(b.bitis);
    const yearEnd = new Date(2025, 11, 31);
    const effectiveEnd = end < yearEnd ? end : yearEnd;
    const months = Math.max(
      0,
      (effectiveEnd.getFullYear() - start.getFullYear()) * 12
        + effectiveEnd.getMonth() - start.getMonth() + 1,
    );
    return s + b.aylikMiktar * b.ogrenciSayisi * months;
  }, 0);

  return { totalStudents, paidAmount, yearEndAmount };
}

export function getCategoryStats(data = burslar) {
  const catStats = {
    'Yemek Bursu': { ogrenci: 0, aylik: 0, toplam: 0, oran: 78 },
    'Nakdi Burs': { ogrenci: 0, aylik: 0, toplam: 0, oran: 65 },
    'Yurt Bursu': { ogrenci: 0, aylik: 0, toplam: 0, oran: 83 },
  };

  data.forEach((b) => {
    if (!catStats[b.kategori]) return;
    catStats[b.kategori].ogrenci += b.ogrenciSayisi;
    catStats[b.kategori].aylik = Math.max(catStats[b.kategori].aylik, b.aylikMiktar);
    catStats[b.kategori].toplam += b.toplamMiktar;
  });

  return catStats;
}

export const SUMMARY_PAID = 12450000;
export const SUMMARY_FORECAST = 18750000;

export function getKurumMap(data = burslar) {
  const kurumMap = {};
  data.forEach((b) => {
    if (!kurumMap[b.kurum]) kurumMap[b.kurum] = { count: 0, total: 0 };
    kurumMap[b.kurum].count += 1;
    kurumMap[b.kurum].total += b.toplamMiktar;
  });
  return kurumMap;
}

export function getCategoryMap(data = burslar) {
  const catMap = { 'Nakdi Burs': 0, 'Yemek Bursu': 0, 'Yurt Bursu': 0 };
  data.forEach((b) => {
    if (catMap[b.kategori] !== undefined) catMap[b.kategori] += b.ogrenciSayisi;
  });
  return catMap;
}

export function getKurumOptions(data = burslar) {
  return [...new Set(data.map((b) => b.kurum))].sort();
}

export function filterScholarships(data, filters) {
  return data.filter((b) => {
    const nameOk =
      !filters.name
      || b.ad.toLowerCase().includes(filters.name.toLowerCase());
    const kurumOk = !filters.kurum || b.kurum === filters.kurum;
    const katOk = !filters.kategori || b.kategori === filters.kategori;
    return nameOk && kurumOk && katOk;
  });
}

export function findScholarshipById(id) {
  return burslar.find((b) => b.id === id) ?? null;
}
