/**
 * Öğrenci Yönetimi — Uluslararası (data-panel="uluslararasi")
 * Kaynak: ogrenci-yonetimi.html + ogrenci-yonetimi.js
 */

export const palette = {
  purple: '#7c77e9',
  purpleDark: '#5b57c5',
  green: '#22c55e',
  orange: '#f59e0b',
  blue: '#3b82f6',
  gray: '#94a3b8',
  lightBlue: '#60a5fa',
  violet: '#a78bfa',
};

export const internationalPrimaryKpis = [
  {
    id: 'international',
    label: 'Uluslararası Öğrenci',
    value: '2.086',
    icon: 'fa-solid fa-globe',
    iconTone: 'green',
    sub: 'Aktif yabancı öğrenci',
  },
  {
    id: 'ratio',
    label: 'Oran',
    value: '%12.4',
    icon: 'fa-solid fa-percent',
    iconTone: 'purple',
    sub: 'Toplam öğrenci içinde',
  },
  {
    id: 'country-count',
    label: 'Ülke Sayısı',
    value: '74',
    icon: 'fa-solid fa-map',
    iconTone: 'blue',
    sub: 'Temsil edilen ülke',
  },
  {
    id: 'exchange',
    label: 'Değişim Öğrencisi',
    value: '312',
    icon: 'fa-solid fa-right-left',
    iconTone: 'orange',
    sub: 'Erasmus / değişim',
  },
];

/** chartUluslararasi — Bölüm bazında uluslararası öğrenci oranı (%) */
export const internationalDepartmentChart = {
  title: 'Bölüm Bazında Uluslararası Öğrenci Oranı',
  subtitle: 'Seçili bölümlerde yabancı öğrenci yüzdesi',
  labels: [
    'Bilgisayar Müh.',
    'İşletme',
    'Elektrik-Elektronik',
    'Uluslararası İlişkiler',
    'Moleküler Biyoloji',
    'Endüstri Müh.',
    'Psikoloji',
    'İktisat',
  ],
  values: [18.6, 15.2, 14.1, 22.4, 11.8, 9.7, 13.5, 16.9],
  colors: [
    palette.purple,
    palette.purpleDark,
    palette.blue,
    palette.lightBlue,
    palette.green,
    palette.orange,
    palette.violet,
    palette.gray,
  ],
  datasetLabel: 'Yabancı öğrenci oranı (%)',
  cutout: '62%',
};

export const worldMapCard = {
  title: 'Dünya Genelinde Uluslararası Öğrenciler',
  subtitle: 'Ülkelere göre öğrenci yoğunluğu',
};

export const countryTableMeta = {
  title: 'Ülkelere Göre Öğrenci Dağılımı',
  subtitle: 'Uluslararası öğrencilerin ülkelere göre dağılımı',
};
