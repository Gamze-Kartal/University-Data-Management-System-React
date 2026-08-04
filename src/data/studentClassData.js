/**
 * Sınıf bazında öğrenci sayıları — kaynak ogrenci-yonetimi.js buildSinifSection
 */

export const sinifKpis = [
  {
    id: 'preparation',
    label: 'Hazırlık',
    value: '1.486',
    description: 'Yabancı dil hazırlık',
    icon: 'fa-solid fa-book-open',
    iconTone: 'purple',
    iconText: null,
  },
  {
    id: 'grade1',
    label: '1. Sınıf',
    value: '3.842',
    description: 'Lisans + önlisans',
    icon: null,
    iconTone: 'purple',
    iconText: '1',
  },
  {
    id: 'grade2',
    label: '2. Sınıf',
    value: '3.210',
    description: 'Lisans + önlisans',
    icon: null,
    iconTone: 'blue',
    iconText: '2',
  },
  {
    id: 'grade3',
    label: '3. Sınıf',
    value: '2.980',
    description: 'Lisans programları',
    icon: null,
    iconTone: 'green',
    iconText: '3',
  },
  {
    id: 'grade4',
    label: '4. Sınıf+',
    value: '2.526',
    description: '4. sınıf ve üstü',
    icon: null,
    iconTone: 'orange',
    iconText: '4',
  },
];

/** b1/b2/uz: [erkek, kadın] */
export const sinifData = [
  { name: 'Hazırlık', b1: [412, 398], b2: [86, 74], uz: [48, 52] },
  { name: '1. Sınıf', b1: [1525, 1807], b2: [210, 188], uz: [62, 50] },
  { name: '2. Sınıf', b1: [1280, 1410], b2: [168, 152], uz: [54, 46] },
  { name: '3. Sınıf', b1: [1180, 1320], b2: [142, 128], uz: [40, 38] },
  { name: '4. Sınıf', b1: [860, 920], b2: [98, 88], uz: [28, 24] },
  { name: '5. Sınıf', b1: [120, 98], b2: [18, 14], uz: [0, 0] },
  { name: '6. Sınıf', b1: [42, 38], b2: [0, 0], uz: [0, 0] },
  { name: 'Ders Aşaması', b1: [420, 462], b2: [210, 207], uz: [22, 21] },
  { name: 'Tez/Proje Aşaması', b1: [186, 214], b2: [94, 88], uz: [12, 10] },
  { name: 'Doktora Yeterlik Aşaması', b1: [68, 72], b2: [24, 28], uz: [0, 0] },
  { name: 'Lisansüstü Bilimsel Hazırlık', b1: [34, 40], b2: [12, 14], uz: [0, 0] },
  { name: 'Proje Aşaması', b1: [56, 48], b2: [20, 18], uz: [6, 4] },
  { name: 'Türkçe Dil Hazırlık', b1: [88, 76], b2: [0, 0], uz: [14, 12] },
  { name: 'Türkçe Hazırlık', b1: [62, 58], b2: [0, 0], uz: [10, 8] },
];
