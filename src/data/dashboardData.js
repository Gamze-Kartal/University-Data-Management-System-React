/**
 * Dashboard mock verileri — kaynak dashboard.html içeriğinden uyarlanmıştır.
 */

export const dashboardKpis = [
  {
    id: 'total-students',
    title: 'Toplam Öğrenci Sayısı',
    value: '28,450',
    icon: 'fa-solid fa-user-graduate',
    color: 'primary',
    trend: { type: 'up', label: '+%4.2 (Geçen yıla göre)' },
  },
  {
    id: 'academic-staff',
    title: 'Akademisyen Sayısı',
    value: '1,420',
    icon: 'fa-solid fa-user-tie',
    color: 'success',
    trend: { type: 'up', label: '+12 bu ay eklendi' },
  },
  {
    id: 'admin-staff',
    title: 'Personel Sayısı',
    value: '980',
    icon: 'fa-solid fa-users-gear',
    color: 'warning',
    trend: { type: 'neutral', label: 'Stabil kadro' },
  },
  {
    id: 'faculty-count',
    title: 'Fakülte Sayısı',
    value: '16',
    icon: 'fa-solid fa-building-columns',
    color: 'info',
    subtext: '12 Lisans, 4 Lisansüstü',
  },
  {
    id: 'department-count',
    title: 'Bölüm Sayısı',
    value: '74',
    icon: 'fa-solid fa-diagram-project',
    color: 'danger',
    subtext: '%98 Aktif Eğitim',
  },
  {
    id: 'program-count',
    title: 'Program Sayısı',
    value: '142',
    icon: 'fa-solid fa-book-bookmark',
    color: 'default',
    subtext: 'Ön Lisans, Lisans, Y.Lisans, Doktora',
  },
];

export const monthlySummary = {
  title: 'Bu Ayki Özet Bilgiler',
  subtitle: 'Üniversite genelinde bu ay gerçekleşen ana istatistikler ve veriler',
  items: [
    {
      id: 'new-registrations',
      label: 'Yeni Kayıt Yaptıran',
      value: '1,240',
      icon: 'fa-solid fa-user-plus',
      tone: 'blue',
    },
    {
      id: 'graduates',
      label: 'Mezun Adayı Öğrenci',
      value: '3,150',
      icon: 'fa-solid fa-award',
      tone: 'emerald',
    },
    {
      id: 'publications',
      label: 'Yayınlanan Makale / Bildiri',
      value: '84',
      icon: 'fa-solid fa-newspaper',
      tone: 'purple',
    },
    {
      id: 'rd-projects',
      label: 'Yürütülen Ar-Ge Projesi',
      value: '42',
      icon: 'fa-solid fa-flask',
      tone: 'amber',
    },
  ],
};

export const facultyStudentsChartData = {
  title: 'Fakültelere Göre Öğrenci Sayısı Grafiği',
  subtitle: 'Üniversitedeki 16 fakültenin öğrenci sayıları dağılımı',
  labels: [
    'Mühendislik Fak.',
    'Tıp Fakültesi',
    'İktisadi ve İd. B.F.',
    'Fen-Edebiyat Fak.',
    'Hukuk Fakültesi',
    'Eğitim Fakültesi',
    'Mimarlık Fakültesi',
    'İletişim Fakültesi',
    'Güzel Sanatlar F.',
    'Diş Hekimliği F.',
  ],
  values: [4850, 3920, 3640, 3120, 2850, 2400, 2100, 1950, 1420, 1200],
  colors: [
    '#5e72e4',
    '#825ee4',
    '#11cdef',
    '#2dce89',
    '#fb6340',
    '#f5365c',
    '#172b4d',
    '#5e72e4',
    '#11cdef',
    '#2dce89',
  ],
};

export const staffDistributionChartData = {
  title: 'Personel Dağılım Grafiği',
  subtitle: 'Akademik unvanlar ve idari personel oranları',
  labels: [
    'Profesör',
    'Doçent',
    'Dr. Öğr. Üyesi',
    'Araştırma Görevlisi',
    'İdari Personel',
    'Teknik Personel',
  ],
  values: [280, 340, 420, 380, 620, 360],
  colors: ['#5e72e4', '#825ee4', '#11cdef', '#2dce89', '#fb6340', '#f5365c'],
};

export const educationLevelChartData = {
  title: 'Öğrenim Düzeyi Dağılım Grafiği',
  subtitle: 'Ön Lisans, Lisans, Yüksek Lisans ve Doktora öğrenci oranları',
  labels: ['Ön Lisans', 'Lisans', 'Yüksek Lisans', 'Doktora'],
  values: [5400, 18200, 3650, 1200],
  colors: ['#5e72e4', '#2dce89', '#825ee4', '#f5365c'],
};
