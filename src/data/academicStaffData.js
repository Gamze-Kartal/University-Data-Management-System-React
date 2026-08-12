/**
 * Akademik Kadro — kaynak: akademik_kadro.html (inline script)
 */

export const academicStaffKpis = [
  {
    id: 'total',
    title: 'Toplam Akademisyen',
    value: '1,420',
    icon: 'fa-solid fa-user-tie',
    iconClass: 'icon-indigo',
    sub: 'Aktif eğitim veren kadrolu ve sözleşmeli',
  },
  {
    id: 'prof-assoc',
    title: 'Profesör & Doçent',
    value: '490',
    icon: 'fa-solid fa-award',
    iconClass: 'icon-purple',
    sub: '210 Profesör | 280 Doçent',
  },
  {
    id: 'dr',
    title: 'Dr. Öğretim Üyeleri',
    value: '430',
    icon: 'fa-solid fa-graduation-cap',
    iconClass: 'icon-cyan',
    sub: 'Araştırma & Geliştirme Odaklı Kadro',
  },
  {
    id: 'citation',
    title: 'Yayın & Atıf Ortalaması',
    value: '4.8',
    icon: 'fa-solid fa-book-open',
    iconClass: 'icon-emerald',
    sub: 'Öğretim üyesi başına atıf oranı',
  },
];

export const titleDistributionChart = {
  title: 'Unvan Dağılımı',
  subtitle: 'Akademik unvan tiplerine göre kadro oranları',
  icon: 'fa-solid fa-id-card-clip',
  labels: [
    'Profesör (210)',
    'Doçent (280)',
    'Dr. Öğr. Üyesi (430)',
    'Öğretim Gör. (220)',
    'Araştırma Gör. (280)',
  ],
  values: [210, 280, 430, 220, 280],
  colors: ['#6366f1', '#a855f7', '#06b6d4', '#10b981', '#f59e0b'],
  cutout: '70%',
};

export const facultyDistributionChart = {
  title: 'Fakültelere Göre Akademisyen Sayısı',
  subtitle: 'En yoğun fakülte kadrolarının dağılımı',
  icon: 'fa-solid fa-building-columns',
  labels: [
    'Tıp Fakültesi',
    'Mühendislik F.',
    'Fen-Edebiyat F.',
    'İİBF',
    'Hukuk Fakültesi',
    'Mimarlık F.',
  ],
  values: [410, 340, 260, 220, 110, 80],
  barColor: '#6366f1',
};

export const genderDistributionChart = {
  title: 'Cinsiyet Dağılımı',
  subtitle: 'Akademik personelin kadın/erkek dağılım oranları',
  icon: 'fa-solid fa-venus-mars',
  labels: ['Kadın Akademisyen (%42)', 'Erkek Akademisyen (%58)'],
  values: [596, 824],
  colors: ['#ec4899', '#3b82f6'],
  cutout: '70%',
};

export const academicTrendChart = {
  title: 'Akademik Kadro Trendi',
  subtitle: 'Son 6 yıldaki akademisyen sayısı büyüme grafiği',
  icon: 'fa-solid fa-chart-line',
  labels: ['2021', '2022', '2023', '2024', '2025', '2026'],
  values: [1150, 1210, 1290, 1350, 1390, 1420],
  borderColor: '#10b981',
  fillColor: 'rgba(16, 185, 129, 0.1)',
};

export const facultyOptions = [
  { value: 'tumu', label: 'Tümünü Seç' },
  { value: 'muhendislik', label: 'Mühendislik Fakültesi' },
  { value: 'tip', label: 'Tıp Fakültesi' },
  { value: 'iibf', label: 'İktisadi ve İdari Bilimler Fakültesi' },
  { value: 'fen-edebiyat', label: 'Fen-Edebiyat Fakültesi' },
];

export const titleFilterOptions = [
  { value: '', label: 'Tüm unvanlar' },
  { value: 'Profesör', label: 'Profesör' },
  { value: 'Doçent', label: 'Doçent' },
  { value: 'Dr. Öğr. Üyesi', label: 'Dr. Öğr. Üyesi' },
  { value: 'Öğretim Gör.', label: 'Öğretim Gör.' },
  { value: 'Arş. Görevlisi', label: 'Arş. Görevlisi' },
];

export const serviceFilterOptions = [
  { value: '', label: 'Tümü' },
  { value: '0-5', label: '0 – 5 Yıl' },
  { value: '6-10', label: '6 – 10 Yıl' },
  { value: '11-15', label: '11 – 15 Yıl' },
  { value: '16+', label: '16+ Yıl' },
];

/** awards: null = None; otherwise list of { icon, text } */
export const facultyData = {
  muhendislik: {
    depts: [
      { name: 'Bilgisayar Mühendisliği', count: 85 },
      { name: 'Elektrik-Elektronik Müh.', count: 70 },
      { name: 'Endüstri Mühendisliği', count: 65 },
      { name: 'Makine Mühendisliği', count: 60 },
      { name: 'İnşaat Mühendisliği', count: 60 },
    ],
    personnel: [
      {
        id: 1,
        name: 'Prof. Dr. Mehmet Özkan',
        email: 'mehmet.ozkan@uni.edu.tr',
        title: 'Profesör',
        titleClass: 'badge-prof',
        dept: 'Bilgisayar Mühendisliği',
        years: '14 Yıl',
        avatar:
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
        sicil: 'AK-2012-4412',
        phone: '+90 (312) 456 78 90',
        serviceAge: '14 Yıl Hizmet (49 Yaş)',
        kadro: '657 Sayılı Kanun (Kadrolu)',
        pub: '34 Uluslararası Yayın',
        bio: 'Yapay Zeka ve Derin Öğrenme alanında uluslararası 30+ akademik yayına sahiptir. TÜBİTAK projelerinde başarıyla yöneticilik yapmaktadır.',
        awards: [
          { icon: 'fa-solid fa-trophy', text: 'TÜBİTAK Bilim Ödülü (2025)' },
          { icon: 'fa-solid fa-medal', text: 'IEEE Yılın Araştırmacısı Ödülü' },
        ],
      },
      {
        id: 2,
        name: 'Doç. Dr. Caner Erdem',
        email: 'caner.erdem@uni.edu.tr',
        title: 'Doçent',
        titleClass: 'badge-assoc',
        dept: 'Elektrik-Elektronik Müh.',
        years: '9 Yıl',
        avatar:
          'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
        sicil: 'AK-2017-3024',
        phone: '+90 (312) 456 88 44',
        serviceAge: '9 Yıl Hizmet (41 Yaş)',
        kadro: '657 Sayılı Kanun (Kadrolu)',
        pub: '18 Uluslararası Yayın',
        bio: 'Gömülü sistemler ve kablosuz haberleşme ağları üzerinde uzmanlaşmıştır.',
        awards: [{ icon: 'fa-solid fa-scroll', text: 'YÖK Teşvik Ödülü (2024)' }],
      },
      {
        id: 3,
        name: 'Dr. Öğr. Üyesi Elif Aksoy',
        email: 'elif.aksoy@uni.edu.tr',
        title: 'Dr. Öğr. Üyesi',
        titleClass: 'badge-dr',
        dept: 'Endüstri Mühendisliği',
        years: '4 Yıl',
        avatar:
          'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
        sicil: 'AK-2022-5590',
        phone: '+90 (312) 456 12 12',
        serviceAge: '4 Yıl Hizmet (35 Yaş)',
        kadro: '657 Sayılı Kanun (Kadrolu)',
        pub: '8 Uluslararası Yayın',
        bio: 'Yöneylem araştırması ve lojistik ağ optimizasyonu üzerine dersler vermektedir.',
        awards: null,
      },
      {
        id: 8,
        name: 'Prof. Dr. Hakan Demir',
        email: 'hakan.demir@uni.edu.tr',
        title: 'Profesör',
        titleClass: 'badge-prof',
        dept: 'Makine Mühendisliği',
        years: '18 Yıl',
        avatar:
          'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
        sicil: 'AK-2008-2201',
        phone: '+90 (312) 456 21 21',
        serviceAge: '18 Yıl Hizmet (52 Yaş)',
        kadro: '657 Sayılı Kanun (Kadrolu)',
        pub: '41 Uluslararası Yayın',
        bio: 'Termodinamik, ısı transferi ve yenilenebilir enerji sistemleri üzerine çalışmaktadır.',
        awards: [
          { icon: 'fa-solid fa-trophy', text: 'Üniversite Bilim Ödülü (2023)' },
        ],
      },
      {
        id: 9,
        name: 'Doç. Dr. Merve Çelik',
        email: 'merve.celik@uni.edu.tr',
        title: 'Doçent',
        titleClass: 'badge-assoc',
        dept: 'İnşaat Mühendisliği',
        years: '11 Yıl',
        avatar:
          'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
        sicil: 'AK-2015-7740',
        phone: '+90 (312) 456 33 55',
        serviceAge: '11 Yıl Hizmet (43 Yaş)',
        kadro: '657 Sayılı Kanun (Kadrolu)',
        pub: '22 Uluslararası Yayın',
        bio: 'Yapı statiği ve deprem mühendisliği alanında uzmanlaşmıştır.',
        awards: [
          {
            icon: 'fa-solid fa-scroll',
            text: 'İnşaat Mühendisleri Odası Teşvik Ödülü',
          },
        ],
      },
      {
        id: 10,
        name: 'Öğr. Gör. Emre Aydın',
        email: 'emre.aydin@uni.edu.tr',
        title: 'Öğretim Gör.',
        titleClass: 'badge-res',
        dept: 'Bilgisayar Mühendisliği',
        years: '6 Yıl',
        avatar:
          'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150',
        sicil: 'AK-2020-6611',
        phone: '+90 (312) 456 44 66',
        serviceAge: '6 Yıl Hizmet (38 Yaş)',
        kadro: 'Sözleşmeli Öğretim Elemanı',
        pub: '5 Uluslararası Yayın',
        bio: 'Yazılım mühendisliği, web teknolojileri ve mobil uygulama geliştirme dersleri vermektedir.',
        awards: null,
      },
      {
        id: 11,
        name: 'Arş. Gör. Deniz Kara',
        email: 'deniz.kara@uni.edu.tr',
        title: 'Arş. Görevlisi',
        titleClass: 'badge-res',
        dept: 'Elektrik-Elektronik Müh.',
        years: '3 Yıl',
        avatar:
          'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150',
        sicil: 'AK-2023-1188',
        phone: '+90 (312) 456 55 77',
        serviceAge: '3 Yıl Hizmet (29 Yaş)',
        kadro: 'Öncelikli Alanlar Araştırma Kadrosu',
        pub: '4 Uluslararası Yayın',
        bio: 'Güç elektroniği ve elektrik makineleri üzerine doktora çalışmalarını sürdürmektedir.',
        awards: null,
      },
      {
        id: 12,
        name: 'Prof. Dr. Sevil Arslan',
        email: 'sevil.arslan@uni.edu.tr',
        title: 'Profesör',
        titleClass: 'badge-prof',
        dept: 'Endüstri Mühendisliği',
        years: '16 Yıl',
        avatar:
          'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150',
        sicil: 'AK-2010-3390',
        phone: '+90 (312) 456 66 88',
        serviceAge: '16 Yıl Hizmet (50 Yaş)',
        kadro: '657 Sayılı Kanun (Kadrolu)',
        pub: '29 Uluslararası Yayın',
        bio: 'Üretim sistemleri, kalite yönetimi ve endüstri 4.0 uygulamaları üzerine çalışmaktadır.',
        awards: [
          { icon: 'fa-solid fa-medal', text: 'Fakülte Üstün Başarı Ödülü (2024)' },
        ],
      },
      {
        id: 13,
        name: 'Dr. Öğr. Üyesi Onur Bilgin',
        email: 'onur.bilgin@uni.edu.tr',
        title: 'Dr. Öğr. Üyesi',
        titleClass: 'badge-dr',
        dept: 'Makine Mühendisliği',
        years: '5 Yıl',
        avatar:
          'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150',
        sicil: 'AK-2021-9055',
        phone: '+90 (312) 456 77 99',
        serviceAge: '5 Yıl Hizmet (36 Yaş)',
        kadro: '657 Sayılı Kanun (Kadrolu)',
        pub: '11 Uluslararası Yayın',
        bio: 'Akışkanlar mekaniği ve sayısal modelleme alanlarında araştırmalar yürütmektedir.',
        awards: null,
      },
      {
        id: 14,
        name: 'Doç. Dr. Pınar Yücel',
        email: 'pinar.yucel@uni.edu.tr',
        title: 'Doçent',
        titleClass: 'badge-assoc',
        dept: 'Bilgisayar Mühendisliği',
        years: '10 Yıl',
        avatar:
          'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
        sicil: 'AK-2016-5520',
        phone: '+90 (312) 456 10 20',
        serviceAge: '10 Yıl Hizmet (40 Yaş)',
        kadro: '657 Sayılı Kanun (Kadrolu)',
        pub: '19 Uluslararası Yayın',
        bio: 'Siber güvenlik, ağ protokolleri ve bulut bilişim sistemleri üzerine uzmanlaşmıştır.',
        awards: [
          {
            icon: 'fa-solid fa-scroll',
            text: 'En İyi Bildiri Ödülü — UYMS 2025',
          },
        ],
      },
    ],
  },
  tip: {
    depts: [
      { name: 'Temel Tıp Bilimleri', count: 120 },
      { name: 'Dahili Tıp Bilimleri', count: 150 },
      { name: 'Cerrahi Tıp Bilimleri', count: 140 },
    ],
    personnel: [
      {
        id: 4,
        name: 'Prof. Dr. Ayşe Yılmaz',
        email: 'ayse.yilmaz@uni.edu.tr',
        title: 'Profesör',
        titleClass: 'badge-prof',
        dept: 'Dahili Tıp Bilimleri',
        years: '20 Yıl',
        avatar:
          'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
        sicil: 'AK-2006-1180',
        phone: '+90 (312) 456 11 22',
        serviceAge: '20 Yıl Hizmet (54 Yaş)',
        kadro: '657 Sayılı Kanun (Kadrolu)',
        pub: '56 Uluslararası Yayın',
        bio: 'Kardiyoloji Anabilim dalı öğretim üyesidir. Kalp yetmezliği tedavileri alanında uluslararası çalışmaları vardır.',
        awards: [
          {
            icon: 'fa-solid fa-trophy',
            text: 'Sağlık Bakanlığı Üstün Hizmet Ödülü',
          },
        ],
      },
      {
        id: 5,
        name: 'Arş. Gör. Burak Şen',
        email: 'burak.sen@uni.edu.tr',
        title: 'Arş. Görevlisi',
        titleClass: 'badge-res',
        dept: 'Cerrahi Tıp Bilimleri',
        years: '2 Yıl',
        avatar:
          'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=150',
        sicil: 'AK-2024-0012',
        phone: '+90 (312) 456 80 91',
        serviceAge: '2 Yıl Hizmet (28 Yaş)',
        kadro: 'Öncelikli Alanlar Araştırma Kadrosu',
        pub: '3 Uluslararası Yayın',
        bio: 'Genel cerrahi üzerine uzmanlık eğitimi almaktadır.',
        awards: null,
      },
      {
        id: 15,
        name: 'Prof. Dr. Halil Demir',
        email: 'halil.demir@uni.edu.tr',
        title: 'Profesör',
        titleClass: 'badge-prof',
        dept: 'Temel Tıp Bilimleri',
        years: '18 Yıl',
        avatar:
          'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=150',
        sicil: 'AK-2008-2210',
        phone: '+90 (312) 456 11 40',
        serviceAge: '18 Yıl Hizmet (52 Yaş)',
        kadro: '657 Sayılı Kanun (Kadrolu)',
        pub: '41 Uluslararası Yayın',
        bio: 'Tıbbi biyoloji ve genetik alanında hücre sinyalizasyonu araştırmaları yürütmektedir.',
        awards: null,
      },
    ],
  },
  iibf: {
    depts: [
      { name: 'İşletme Bölümü', count: 80 },
      { name: 'İktisat Bölümü', count: 70 },
      { name: 'Uluslararası İlişkiler', count: 70 },
    ],
    personnel: [
      {
        id: 6,
        name: 'Doç. Dr. Selim Kaya',
        email: 'selim.kaya@uni.edu.tr',
        title: 'Doçent',
        titleClass: 'badge-assoc',
        dept: 'İşletme Bölümü',
        years: '8 Yıl',
        avatar:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
        sicil: 'AK-2018-8812',
        phone: '+90 (312) 456 30 30',
        serviceAge: '8 Yıl Hizmet (42 Yaş)',
        kadro: '657 Sayılı Kanun (Kadrolu)',
        pub: '12 Uluslararası Yayın',
        bio: 'Kurumsal yönetim, pazarlama stratejileri ve tüketici davranışları uzmanıdır.',
        awards: null,
      },
      {
        id: 16,
        name: 'Prof. Dr. Elif Arslan',
        email: 'elif.arslan@uni.edu.tr',
        title: 'Profesör',
        titleClass: 'badge-prof',
        dept: 'İktisat Bölümü',
        years: '16 Yıl',
        avatar:
          'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
        sicil: 'AK-2010-3340',
        phone: '+90 (312) 456 30 40',
        serviceAge: '16 Yıl Hizmet (48 Yaş)',
        kadro: '657 Sayılı Kanun (Kadrolu)',
        pub: '28 Uluslararası Yayın',
        bio: 'Makroekonomi ve para politikası alanlarında çalışmalar yapmaktadır.',
        awards: null,
      },
      {
        id: 17,
        name: 'Dr. Öğr. Üyesi Kerem Aydın',
        email: 'kerem.aydin@uni.edu.tr',
        title: 'Dr. Öğr. Üyesi',
        titleClass: 'badge-dr',
        dept: 'Uluslararası İlişkiler',
        years: '5 Yıl',
        avatar:
          'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
        sicil: 'AK-2021-7721',
        phone: '+90 (312) 456 30 50',
        serviceAge: '5 Yıl Hizmet (36 Yaş)',
        kadro: '657 Sayılı Kanun (Kadrolu)',
        pub: '9 Uluslararası Yayın',
        bio: 'Uluslararası güvenlik ve diplomasi tarihi üzerine araştırmalar yürütmektedir.',
        awards: null,
      },
    ],
  },
  'fen-edebiyat': {
    depts: [
      { name: 'Matematik Bölümü', count: 90 },
      { name: 'Fizik Bölümü', count: 85 },
      { name: 'Kimya Bölümü', count: 85 },
    ],
    personnel: [
      {
        id: 7,
        name: 'Dr. Öğr. Üyesi Zeynep Şahin',
        email: 'zeynep.sahin@uni.edu.tr',
        title: 'Dr. Öğr. Üyesi',
        titleClass: 'badge-dr',
        dept: 'Matematik Bölümü',
        years: '3 Yıl',
        avatar:
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
        sicil: 'AK-2023-4512',
        phone: '+90 (312) 456 50 50',
        serviceAge: '3 Yıl Hizmet (33 Yaş)',
        kadro: '657 Sayılı Kanun (Kadrolu)',
        pub: '6 Uluslararası Yayın',
        bio: 'Topoloji ve diferansiyel denklemler alanında araştırmalar yapmaktadır.',
        awards: null,
      },
      {
        id: 18,
        name: 'Doç. Dr. Onur Çelik',
        email: 'onur.celik@uni.edu.tr',
        title: 'Doçent',
        titleClass: 'badge-assoc',
        dept: 'Fizik Bölümü',
        years: '11 Yıl',
        avatar:
          'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
        sicil: 'AK-2015-6108',
        phone: '+90 (312) 456 50 60',
        serviceAge: '11 Yıl Hizmet (41 Yaş)',
        kadro: '657 Sayılı Kanun (Kadrolu)',
        pub: '22 Uluslararası Yayın',
        bio: 'Yoğun madde fiziği ve nanomalzeme karakterizasyonu üzerine çalışmaktadır.',
        awards: null,
      },
      {
        id: 19,
        name: 'Arş. Gör. Melis Kara',
        email: 'melis.kara@uni.edu.tr',
        title: 'Arş. Görevlisi',
        titleClass: 'badge-res',
        dept: 'Kimya Bölümü',
        years: '2 Yıl',
        avatar:
          'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
        sicil: 'AK-2024-0904',
        phone: '+90 (312) 456 50 70',
        serviceAge: '2 Yıl Hizmet (27 Yaş)',
        kadro: 'Öncelikli Alanlar Araştırma Kadrosu',
        pub: '4 Uluslararası Yayın',
        bio: 'Organik sentez ve yeşil kimya uygulamaları alanında doktora çalışmalarını sürdürmektedir.',
        awards: null,
      },
    ],
  },
};

export function isAllFaculties(facultyKey) {
  return facultyKey === 'tumu';
}

export function getFacultyDepts(facultyKey) {
  if (isAllFaculties(facultyKey)) {
    return Object.entries(facultyData).flatMap(([key, data]) =>
      data.depts.map((d) => ({ ...d, facultyKey: key })),
    );
  }
  return facultyData[facultyKey].depts.map((d) => ({
    ...d,
    facultyKey,
  }));
}

export function getFacultyPersonnel(facultyKey) {
  if (isAllFaculties(facultyKey)) {
    return Object.entries(facultyData).flatMap(([key, data]) =>
      data.personnel.map((p) => ({ ...p, facultyKey: key })),
    );
  }
  return facultyData[facultyKey].personnel.map((p) => ({
    ...p,
    facultyKey,
  }));
}

export function normalizeTr(str) {
  return String(str || '')
    .toLocaleLowerCase('tr-TR')
    .normalize('NFC')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseServiceYears(value) {
  const match = String(value || '').match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

export function matchesServiceRange(years, range) {
  if (!range) return true;
  const y = parseServiceYears(years);
  if (range === '0-5') return y <= 5;
  if (range === '6-10') return y >= 6 && y <= 10;
  if (range === '11-15') return y >= 11 && y <= 15;
  if (range === '16+') return y >= 16;
  return true;
}
