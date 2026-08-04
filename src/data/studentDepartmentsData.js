/**
 * Bölümlere göre öğrenci sayıları — kaynak ogrenci-yonetimi.js buildProgramTables
 */

export const PROGRAM_YEARS = ['2022–2023', '2023–2024', '2024–2025', '2025–2026'];

export const PROGRAM_COLORS = [
  '#6b1d2a',
  '#a6915c',
  '#222a35',
  '#7c77e9',
  '#3b82f6',
  '#22c55e',
  '#f59e0b',
  '#ec4899',
];

export const levelFilterOptions = [
  { id: 'lisans', label: 'Lisans' },
  { id: 'yuksek', label: 'Yüksek Lisans' },
  { id: 'doktora', label: 'Doktora' },
];

export const levelKpis = {
  lisans: [
    {
      id: 'lisans-total',
      label: 'Lisans Toplam',
      value: '10.240',
      icon: 'fa-solid fa-book',
      iconTone: 'purple',
      sub: 'Aktif lisans öğrencisi',
    },
    {
      id: 'lisans-dept',
      label: 'Bölüm Sayısı',
      value: '8',
      icon: 'fa-solid fa-file-lines',
      iconTone: 'blue',
      sub: 'Lisans bölümü',
    },
    {
      id: 'lisans-new',
      label: 'Yeni Kayıt',
      value: '1.842',
      icon: 'fa-solid fa-plus',
      iconTone: 'green',
      sub: 'Bu akademik yıl',
    },
  ],
  yuksek: [
    {
      id: 'yuksek-total',
      label: 'Yüksek Lisans',
      value: '2.680',
      icon: 'fa-solid fa-book',
      iconTone: 'blue',
      sub: 'Aktif yüksek lisans',
    },
    {
      id: 'yuksek-dept',
      label: 'Bölüm Sayısı',
      value: '8',
      icon: 'fa-solid fa-file-lines',
      iconTone: 'green',
      sub: 'Yüksek lisans bölümü',
    },
    {
      id: 'yuksek-new',
      label: 'Yeni Kayıt',
      value: '642',
      icon: 'fa-solid fa-plus',
      iconTone: 'purple',
      sub: 'Bu akademik yıl',
    },
  ],
  doktora: [
    {
      id: 'doktora-total',
      label: 'Doktora',
      value: '980',
      icon: 'fa-solid fa-book',
      iconTone: 'purple',
      sub: 'Aktif doktora öğrencisi',
    },
    {
      id: 'doktora-dept',
      label: 'Bölüm Sayısı',
      value: '8',
      icon: 'fa-solid fa-file-lines',
      iconTone: 'blue',
      sub: 'Doktora programı',
    },
    {
      id: 'doktora-new',
      label: 'Yeni Kayıt',
      value: '184',
      icon: 'fa-solid fa-plus',
      iconTone: 'green',
      sub: 'Bu akademik yıl',
    },
  ],
};

export const levelTableTitles = {
  lisans: 'Bölümlere Göre Lisans Öğrenci Sayıları',
  yuksek: 'Bölümlere Göre Yüksek Lisans Öğrenci Sayıları',
  doktora: 'Bölümlere Göre Doktora Öğrenci Sayıları',
};

/** rows: [erkek, kadın, toplam] per year */
export const lisansData = [
  { name: 'Bilgisayar Mühendisliği', rows: [[520, 280, 800], [560, 300, 860], [580, 320, 900], [580, 320, 900]] },
  { name: 'Elektrik-Elektronik Müh.', rows: [[480, 260, 740], [500, 280, 780], [510, 290, 800], [510, 290, 800]] },
  { name: 'Makine Mühendisliği', rows: [[440, 220, 660], [460, 240, 700], [470, 250, 720], [470, 250, 720]] },
  { name: 'İşletme', rows: [[380, 420, 800], [400, 440, 840], [410, 450, 860], [410, 450, 860]] },
  { name: 'İktisat', rows: [[320, 340, 660], [340, 360, 700], [350, 370, 720], [350, 370, 720]] },
  { name: 'Matematik', rows: [[260, 320, 580], [270, 340, 610], [280, 350, 630], [280, 350, 630]] },
  { name: 'Psikoloji', rows: [[180, 420, 600], [190, 440, 630], [200, 450, 650], [200, 450, 650]] },
  { name: 'Hukuk', rows: [[340, 380, 720], [360, 400, 760], [370, 410, 780], [370, 410, 780]] },
];

export const yuksekData = [
  { name: 'Bilgisayar Mühendisliği', rows: [[180, 120, 300], [190, 130, 320], [200, 140, 340], [200, 140, 340]] },
  { name: 'Elektrik-Elektronik Müh.', rows: [[150, 100, 250], [160, 110, 270], [165, 115, 280], [165, 115, 280]] },
  { name: 'İşletme', rows: [[140, 180, 320], [150, 190, 340], [155, 195, 350], [155, 195, 350]] },
  { name: 'İktisat', rows: [[110, 140, 250], [120, 150, 270], [125, 155, 280], [125, 155, 280]] },
  { name: 'Matematik', rows: [[90, 80, 170], [95, 85, 180], [100, 90, 190], [100, 90, 190]] },
  { name: 'Eğitim Bilimleri', rows: [[100, 160, 260], [105, 170, 275], [110, 175, 285], [110, 175, 285]] },
  { name: 'Kamu Yönetimi', rows: [[80, 120, 200], [85, 125, 210], [90, 130, 220], [90, 130, 220]] },
  { name: 'Sağlık Yönetimi', rows: [[70, 110, 180], [75, 115, 190], [80, 120, 200], [80, 120, 200]] },
];

export const doktoraData = [
  { name: 'Bilgisayar Mühendisliği', rows: [[78, 62, 140], [85, 67, 152], [88, 72, 160], [88, 72, 160]] },
  { name: 'Elektrik-Elektronik Müh.', rows: [[70, 55, 125], [74, 59, 133], [76, 64, 140], [76, 64, 140]] },
  { name: 'İşletme', rows: [[52, 63, 115], [56, 68, 124], [58, 72, 130], [58, 72, 130]] },
  { name: 'İktisat', rows: [[45, 50, 95], [48, 54, 102], [50, 60, 110], [50, 60, 110]] },
  { name: 'Matematik', rows: [[46, 42, 88], [50, 46, 96], [54, 51, 105], [54, 51, 105]] },
  { name: 'Eğitim Bilimleri', rows: [[40, 62, 102], [43, 68, 111], [45, 75, 120], [45, 75, 120]] },
  { name: 'Kamu Yönetimi', rows: [[48, 50, 98], [51, 54, 105], [54, 61, 115], [54, 61, 115]] },
  { name: 'Sağlık Yönetimi', rows: [[36, 48, 84], [38, 53, 91], [40, 60, 100], [40, 60, 100]] },
];

export const programDataByLevel = {
  lisans: lisansData,
  yuksek: yuksekData,
  doktora: doktoraData,
};

export function toDeptChartData(data) {
  return data.map((row, i) => {
    const last = row.rows[row.rows.length - 1];
    return {
      name: row.name,
      value: last[2],
      color: PROGRAM_COLORS[i % PROGRAM_COLORS.length],
    };
  });
}
