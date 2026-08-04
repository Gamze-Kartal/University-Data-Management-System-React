/**
 * Öğrenci Yönetimi — Genel Bakış (data-panel="toplam")
 * Kaynak: ogrenci-yonetimi.html + ogrenci-yonetimi.js
 */

export const palette = {
  purple: '#7c77e9',
  purpleDark: '#5b57c5',
  green: '#22c55e',
  orange: '#f59e0b',
  blue: '#3b82f6',
  gray: '#94a3b8',
  pink: '#ec4899',
};

export const overviewPrimaryKpis = [
  {
    id: 'total',
    label: 'Toplam Öğrenci',
    value: '16.842',
    icon: 'fa-solid fa-user',
    iconTone: 'purple',
    sub: 'Tüm kayıtlı öğrenciler',
  },
  {
    id: 'active',
    label: 'Aktif Öğrenci',
    value: '14.218',
    icon: 'fa-solid fa-check',
    iconTone: 'green',
    sub: '%84.4 Toplam kayıt',
  },
  {
    id: 'passive',
    label: 'Pasif Öğrenci',
    value: '1.124',
    icon: 'fa-solid fa-pause',
    iconTone: 'orange',
    sub: 'Kayıt dondurma / izin',
  },
  {
    id: 'graduates',
    label: 'Mezun Öğrenci',
    value: '38.650',
    icon: 'fa-solid fa-graduation-cap',
    iconTone: 'blue',
    sub: 'Toplam mezun sayısı',
  },
  {
    id: 'new-this-year',
    label: 'Bu Yıl Kayıt',
    value: '2.186',
    icon: 'fa-solid fa-plus',
    iconTone: 'purple',
    sub: '2025–2026 yeni kayıt',
  },
];

export const overviewMetricKpis = [
  {
    id: 'avg-graduation',
    label: 'Ortalama Mezuniyet Süresi',
    value: '4.6',
    valueSuffix: 'yıl',
    icon: 'fa-solid fa-clock',
    iconTone: 'orange',
    sub: 'Lisans bölümleri',
  },
  {
    id: 'international-ratio',
    label: 'Yabancı Öğrenci Oranı',
    value: '%12.4',
    icon: 'fa-solid fa-globe',
    iconTone: 'green',
    sub: 'Tüm aktif öğrenciler',
  },
];

export const overviewGenderKpis = [
  {
    id: 'female',
    label: 'Kadın',
    value: '7.420',
    icon: 'fa-solid fa-venus',
    iconTone: 'purple',
    sub: '%52.2 aktif öğrenci',
  },
  {
    id: 'male',
    label: 'Erkek',
    value: '6.610',
    icon: 'fa-solid fa-mars',
    iconTone: 'blue',
    sub: '%46.5 aktif öğrenci',
  },
];

export const educationLevelChart = {
  title: 'Öğrenim Düzeyi Dağılımı',
  subtitle: 'Tüm kayıtlı öğrenci kırılımı',
  labels: ['Lisans', 'Yüksek Lisans', 'Doktora', 'Önlisans', 'Hazırlık'],
  values: [10240, 2680, 980, 318, 1486],
  colors: [
    palette.purple,
    palette.blue,
    palette.green,
    palette.orange,
    palette.pink,
  ],
};

export const studentTrendChart = {
  title: 'Yıllara Göre Toplam Öğrenci',
  subtitle: 'Son 6 akademik yıl',
  labels: ['2020-21', '2021-22', '2022-23', '2023-24', '2024-25', '2025-26'],
  values: [14820, 15240, 15610, 16020, 16480, 16842],
  borderColor: palette.purple,
  fillColor: 'rgba(124, 119, 233, 0.15)',
};

export const genderDistributionChart = {
  title: 'Cinsiyet Dağılımı',
  subtitle: 'Aktif öğrenci kırılımı',
  labels: ['Kadın', 'Erkek'],
  values: [7420, 6610],
  colors: [palette.purple, palette.blue],
};

export const genderByFacultyChart = {
  title: 'Fakülteye Göre Cinsiyet',
  subtitle: 'Kadın–erkek karşılaştırma',
  labels: ['Mühendislik', 'Fen-Edebiyat', 'İİBF', 'Eğitim', 'Uyg. Bilimler'],
  female: [1680, 2140, 1480, 1120, 760],
  male: [2320, 1380, 1180, 480, 580],
  femaleColor: palette.purple,
  maleColor: palette.blue,
};
