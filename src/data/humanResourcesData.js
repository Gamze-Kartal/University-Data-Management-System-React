/**
 * İnsan Kaynakları — kaynak: insan_kaynaklari.html (idari) + akademik_kadro KPI özeti
 */

export const hrOverviewKpis = [
  {
    id: 'total',
    title: 'Toplam Personel',
    value: '2,400',
    icon: 'fa-solid fa-users',
    iconClass: 'icon-indigo',
    sub: 'Akademik 1,420 + İdari 980',
  },
  {
    id: 'academic',
    title: 'Akademik Personel',
    value: '1,420',
    icon: 'fa-solid fa-user-tie',
    iconClass: 'icon-purple',
    sub: 'Aktif eğitim veren kadrolu ve sözleşmeli',
    path: '/insan-kaynaklari/akademik',
  },
  {
    id: 'admin',
    title: 'İdari Personel',
    value: '980',
    icon: 'fa-solid fa-users-gear',
    iconClass: 'icon-cyan',
    sub: 'Genel Hizmet, Teknik & Sağlık',
    path: '/insan-kaynaklari/idari',
  },
  {
    id: 'active-admin',
    title: 'Aktif İdari Kadro',
    value: '925',
    icon: 'fa-solid fa-user-check',
    iconClass: 'icon-emerald',
    sub: 'Fiilen görevde olan idari personel',
  },
];

export const administrativeKpis = [
  {
    id: 'total',
    title: 'Toplam İdari Personel',
    value: '980',
    icon: 'fa-solid fa-users-gear',
    iconClass: 'icon-indigo',
    sub: 'Genel Hizmet, Teknik & Sağlık',
  },
  {
    id: 'active',
    title: 'Aktif Çalışan Personel',
    value: '925',
    icon: 'fa-solid fa-user-check',
    iconClass: 'icon-emerald',
    sub: 'Fiilen görevde olan kadro',
  },
  {
    id: 'passive',
    title: 'Pasif (İzinli/Askıda)',
    value: '55',
    icon: 'fa-solid fa-user-slash',
    iconClass: 'icon-rose',
    sub: 'Ücretsiz izin, geçici görev',
  },
  {
    id: 'new-hires',
    title: 'Bu Yıl İşe Başlayanlar',
    value: '48',
    icon: 'fa-solid fa-user-plus',
    iconClass: 'icon-amber',
    sub: '2026 yılı yeni girişli kadro',
  },
  {
    id: 'occupancy',
    title: 'Kadro Doluluk Oranı',
    value: '%96.1',
    icon: 'fa-solid fa-chart-pie',
    iconClass: 'icon-cyan',
    sub: 'Boş Kontenjan: 40 Kadro',
  },
];

export const administrativeStaffUnits = [
  { unit: 'İdari & Mali İşler', male: 132, female: 108 },
  { unit: 'Öğrenci İşleri D.B.', male: 95, female: 85 },
  { unit: 'Personel Daire Bşk.', male: 55, female: 65 },
  { unit: 'Bilgi İşlem D.B.', male: 78, female: 32 },
  { unit: 'Kütüphane D.B.', male: 30, female: 55 },
  { unit: 'Sağlık Kültür Spor D.B.', male: 42, female: 53 },
  { unit: 'Strateji Geliştirme', male: 40, female: 35 },
  { unit: 'Yapı İşleri D.B.', male: 67, female: 8 },
  { unit: 'Diş Hekimliği Fakültesi', male: 56, female: 82 },
  { unit: 'Hukuk Müşavirliği', male: 18, female: 22 },
  { unit: 'Basın ve Halkla İlişkiler', male: 12, female: 19 },
  { unit: 'Döner Sermaye İşletme Müdürlüğü', male: 28, female: 24 },
].map((row) => ({
  ...row,
  total: (Number(row.male) || 0) + (Number(row.female) || 0),
}));

export const titleDistributionData = {
  title: 'Unvan Dağılım Grafiği',
  subtitle: 'İdari personel unvanlarına göre sayıları',
  icon: 'fa-solid fa-briefcase',
  labels: [
    'Memur',
    'Şef',
    'Bilgisayar İşletmeni',
    'Teknisyen',
    'Şube Müdürü',
    'Uzman',
    'Daire Başkanı',
    'Diğer',
  ],
  values: [320, 180, 150, 120, 80, 70, 40, 20],
  color: '#f59e0b',
};

export const statusDistributionData = {
  title: 'Personel Durum Oranı',
  subtitle: 'Aktif ve pasif kadro dağılımı',
  icon: 'fa-solid fa-toggle-on',
  labels: ['Aktif Çalışanlar (%94.4)', 'Pasif / İzinli (%5.6)'],
  values: [925, 55],
  colors: ['#10b981', '#f43f5e'],
};

export const palette = { purple: '#7c77e9', blue: '#3b82f6' };

export const administrativePersonnel = [
  {
    id: 1,
    unitKey: 'Öğrenci İşleri D.B.',
    name: 'Ahmet Arslan',
    gender: 'male',
    email: 'ahmet.arslan@uni.edu.tr',
    title: 'Daire Başkanı',
    unit: 'Öğrenci İşleri Daire Başkanlığı',
    years: '18 Yıl',
    status: 'active',
    statusText: 'Aktif',
    hireDate: '14.04.2008',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    sicil: 'İD-2008-1024',
    phone: '+90 (312) 456 99 88',
    serviceAge: '18 Yıl Hizmet (52 Yaş)',
    kadro: '657 Genel İdari Hizmetler',
    bio: 'Öğrenci işleri dairesi genel operasyon yönetimi, harç işlemleri, mezuniyet takibi koordinatörüdür.',
    awards: [{ icon: 'fa-solid fa-star', text: 'İdari Başarı ve Üstün Hizmet Belgesi (2024)' }],
  },
  {
    id: 2,
    unitKey: 'Öğrenci İşleri D.B.',
    name: 'Zeynep Demir',
    gender: 'female',
    email: 'zeynep.demir@uni.edu.tr',
    title: 'Şube Müdürü',
    unit: 'Öğrenci İşleri Daire Başkanlığı',
    years: '9 Yıl',
    status: 'active',
    statusText: 'Aktif',
    hireDate: '11.03.2017',
    avatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150',
    sicil: 'İD-2017-3310',
    phone: '+90 (312) 456 99 70',
    serviceAge: '9 Yıl Hizmet (38 Yaş)',
    kadro: '657 Genel İdari Hizmetler',
    bio: 'Kayıt yenileme ve öğrenci belge süreçlerini yönetir.',
    awards: null,
  },
  {
    id: 3,
    unitKey: 'Personel Daire Bşk.',
    name: 'Fatma Şahin',
    gender: 'female',
    email: 'fatma.sahin@uni.edu.tr',
    title: 'Şube Müdürü',
    unit: 'Personel Daire Başkanlığı',
    years: '12 Yıl',
    status: 'active',
    statusText: 'Aktif',
    hireDate: '02.09.2014',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
    sicil: 'İD-2014-5590',
    phone: '+90 (312) 456 77 11',
    serviceAge: '12 Yıl Hizmet (44 Yaş)',
    kadro: '657 Genel İdari Hizmetler',
    bio: 'İnsan kaynakları özlük işleri ve dijital arşiv yönetim sorumlusudur.',
    awards: [{ icon: 'fa-solid fa-star', text: 'Yılın İdari Hizmet Ödülü (2025)' }],
  },
  {
    id: 4,
    unitKey: 'Personel Daire Bşk.',
    name: 'Murat Yıldız',
    gender: 'male',
    email: 'murat.yildiz@uni.edu.tr',
    title: 'Uzman',
    unit: 'Personel Daire Başkanlığı',
    years: '6 Yıl',
    status: 'active',
    statusText: 'Aktif',
    hireDate: '18.06.2020',
    avatar:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
    sicil: 'İD-2020-6122',
    phone: '+90 (312) 456 77 20',
    serviceAge: '6 Yıl Hizmet (35 Yaş)',
    kadro: '657 Genel İdari Hizmetler',
    bio: 'Atama ve nakil işlemleri süreç sorumlusu.',
    awards: null,
  },
  {
    id: 5,
    unitKey: 'Bilgi İşlem D.B.',
    name: 'Caner Özcan',
    gender: 'male',
    email: 'caner.ozcan@uni.edu.tr',
    title: 'Sistem Yöneticisi',
    unit: 'Bilgi İşlem Daire Başkanlığı',
    years: '2 Yıl',
    status: 'active',
    statusText: 'Aktif',
    hireDate: '10.01.2024',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    sicil: 'İD-2024-8840',
    phone: '+90 (312) 456 44 22',
    serviceAge: '2 Yıl Hizmet (29 Yaş)',
    kadro: '657 Sayılı Kanun (Sözleşmeli 4/B)',
    bio: 'Üniversite sunucu altyapıları ve siber güvenlik yönetiminden sorumludur.',
    awards: null,
  },
  {
    id: 6,
    unitKey: 'Bilgi İşlem D.B.',
    name: 'Elif Kara',
    gender: 'female',
    email: 'elif.kara@uni.edu.tr',
    title: 'Yazılım Destek Uzmanı',
    unit: 'Bilgi İşlem Daire Başkanlığı',
    years: '4 Yıl',
    status: 'active',
    statusText: 'Aktif',
    hireDate: '22.08.2022',
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
    sicil: 'İD-2022-7401',
    phone: '+90 (312) 456 44 30',
    serviceAge: '4 Yıl Hizmet (31 Yaş)',
    kadro: '657 Sayılı Kanun (Sözleşmeli 4/B)',
    bio: 'Öğrenci bilgi sistemi ve portal destek ekibinde çalışır.',
    awards: null,
  },
  {
    id: 7,
    unitKey: 'Kütüphane D.B.',
    name: 'Merve Kaya',
    gender: 'female',
    email: 'merve.kaya@uni.edu.tr',
    title: 'Kütüphaneci',
    unit: 'Kütüphane Daire Başkanlığı',
    years: '1 Yıl',
    status: 'active',
    statusText: 'Aktif',
    hireDate: '05.01.2026',
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
    sicil: 'İD-2026-0045',
    phone: '+90 (312) 456 80 80',
    serviceAge: 'Bu Yıl Başladı (26 Yaş)',
    kadro: '657 Sayılı Kanun (Sözleşmeli 4/B)',
    bio: 'Elektronik veri tabanları ve yayın abonelik yönetim biriminde görev yapmaktadır.',
    awards: null,
  },
  {
    id: 8,
    unitKey: 'İdari & Mali İşler',
    name: 'Selin Aksoy',
    gender: 'female',
    email: 'selin.aksoy@uni.edu.tr',
    title: 'Şef / Büro Personeli',
    unit: 'İdari ve Mali İşler D.B.',
    years: '8 Yıl',
    status: 'passive',
    statusText: 'İzinli',
    hireDate: '15.10.2018',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    sicil: 'İD-2018-4090',
    phone: '+90 (312) 456 88 12',
    serviceAge: '8 Yıl Hizmet (34 Yaş - Ücretsiz İzinli)',
    kadro: '657 Genel İdari Hizmetler',
    bio: 'Maaş tahakkuk ve satın alma işlemleri süreç sorumlusudur.',
    awards: null,
  },
  {
    id: 9,
    unitKey: 'İdari & Mali İşler',
    name: 'Kemal Aydın',
    gender: 'male',
    email: 'kemal.aydin@uni.edu.tr',
    title: 'Muhasebe Uzmanı',
    unit: 'İdari ve Mali İşler D.B.',
    years: '11 Yıl',
    status: 'active',
    statusText: 'Aktif',
    hireDate: '03.02.2015',
    avatar:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150',
    sicil: 'İD-2015-2288',
    phone: '+90 (312) 456 88 01',
    serviceAge: '11 Yıl Hizmet (41 Yaş)',
    kadro: '657 Genel İdari Hizmetler',
    bio: 'Bütçe uygulama ve ödeme emri süreçlerini yürütür.',
    awards: [{ icon: 'fa-solid fa-star', text: 'Mali İşler Teşekkür Belgesi (2023)' }],
  },
  {
    id: 10,
    unitKey: 'Yapı İşleri D.B.',
    name: 'Hakan Çelik',
    gender: 'male',
    email: 'hakan.celik@uni.edu.tr',
    title: 'Teknisyen',
    unit: 'Yapı İşleri ve Teknik D.B.',
    years: '1 Yıl',
    status: 'active',
    statusText: 'Aktif',
    hireDate: '12.02.2026',
    avatar:
      'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=150',
    sicil: 'İD-2026-0098',
    phone: '+90 (312) 456 30 40',
    serviceAge: 'Bu Yıl Başladı (28 Yaş)',
    kadro: 'Teknik Hizmetler Sınıfı',
    bio: 'Kampüs iklimlendirme ve elektrik altyapı bakım ekibindedir.',
    awards: null,
  },
  {
    id: 11,
    unitKey: 'Sağlık Kültür Spor D.B.',
    name: 'Ayşe Güneş',
    gender: 'female',
    email: 'ayse.gunes@uni.edu.tr',
    title: 'Spor Uzmanı',
    unit: 'Sağlık Kültür Spor Daire Başkanlığı',
    years: '5 Yıl',
    status: 'active',
    statusText: 'Aktif',
    hireDate: '09.09.2021',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    sicil: 'İD-2021-5512',
    phone: '+90 (312) 456 55 10',
    serviceAge: '5 Yıl Hizmet (33 Yaş)',
    kadro: '657 Genel İdari Hizmetler',
    bio: 'Öğrenci spor faaliyetleri ve kulüp koordinasyonundan sorumludur.',
    awards: null,
  },
  {
    id: 12,
    unitKey: 'Strateji Geliştirme',
    name: 'Burak Öztürk',
    gender: 'male',
    email: 'burak.ozturk@uni.edu.tr',
    title: 'Planlama Uzmanı',
    unit: 'Strateji Geliştirme Daire Başkanlığı',
    years: '7 Yıl',
    status: 'active',
    statusText: 'Aktif',
    hireDate: '14.04.2019',
    avatar:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150',
    sicil: 'İD-2019-4410',
    phone: '+90 (312) 456 66 40',
    serviceAge: '7 Yıl Hizmet (36 Yaş)',
    kadro: '657 Genel İdari Hizmetler',
    bio: 'Stratejik plan izleme ve performans göstergeleri raporlaması yapar.',
    awards: null,
  },
  {
    id: 13,
    unitKey: 'Diş Hekimliği Fakültesi',
    name: 'Dr. Nilüfer Akın',
    gender: 'female',
    email: 'nilufer.akin@uni.edu.tr',
    title: 'Fakülte Sekreteri',
    unit: 'Diş Hekimliği Fakültesi',
    years: '10 Yıl',
    status: 'active',
    statusText: 'Aktif',
    hireDate: '01.08.2016',
    avatar:
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=150',
    sicil: 'İD-2016-3901',
    phone: '+90 (312) 456 21 00',
    serviceAge: '10 Yıl Hizmet (40 Yaş)',
    kadro: '657 Genel İdari Hizmetler',
    bio: 'Fakülte akademik ve idari süreç koordinasyonunu yürütür.',
    awards: null,
  },
  {
    id: 14,
    unitKey: 'Hukuk Müşavirliği',
    name: 'Av. Emre Kılıç',
    gender: 'male',
    email: 'emre.kilic@uni.edu.tr',
    title: 'Hukuk Müşaviri',
    unit: 'Hukuk Müşavirliği',
    years: '13 Yıl',
    status: 'active',
    statusText: 'Aktif',
    hireDate: '20.05.2013',
    avatar:
      'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=150',
    sicil: 'İD-2013-1188',
    phone: '+90 (312) 456 12 12',
    serviceAge: '13 Yıl Hizmet (45 Yaş)',
    kadro: '657 Genel İdari Hizmetler',
    bio: 'Üniversite sözleşmeleri ve idari davalardan sorumludur.',
    awards: null,
  },
  {
    id: 15,
    unitKey: 'Basın ve Halkla İlişkiler',
    name: 'Deniz Yalçın',
    gender: 'male',
    email: 'deniz.yalcin@uni.edu.tr',
    title: 'İletişim Uzmanı',
    unit: 'Basın ve Halkla İlişkiler',
    years: '3 Yıl',
    status: 'active',
    statusText: 'Aktif',
    hireDate: '07.11.2023',
    avatar:
      'https://images.unsplash.com/photo-1547425260-76bcad1676c2?auto=format&fit=crop&q=80&w=150',
    sicil: 'İD-2023-8022',
    phone: '+90 (312) 456 33 33',
    serviceAge: '3 Yıl Hizmet (30 Yaş)',
    kadro: '657 Sayılı Kanun (Sözleşmeli 4/B)',
    bio: 'Kurumsal iletişim ve sosyal medya içerik yönetimini yürütür.',
    awards: null,
  },
  {
    id: 16,
    unitKey: 'Döner Sermaye İşletme Müdürlüğü',
    name: 'Pınar Erdem',
    gender: 'female',
    email: 'pinar.erdem@uni.edu.tr',
    title: 'İşletme Müdürü',
    unit: 'Döner Sermaye İşletme Müdürlüğü',
    years: '15 Yıl',
    status: 'active',
    statusText: 'Aktif',
    hireDate: '12.01.2011',
    avatar:
      'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=150',
    sicil: 'İD-2011-0902',
    phone: '+90 (312) 456 70 70',
    serviceAge: '15 Yıl Hizmet (47 Yaş)',
    kadro: '657 Genel İdari Hizmetler',
    bio: 'Döner sermaye gelir-gider ve faturalama süreçlerini yönetir.',
    awards: [{ icon: 'fa-solid fa-star', text: 'Üstün Hizmet Belgesi (2022)' }],
  },
];

export function formatCount(n) {
  if (n == null || n === '' || Number.isNaN(Number(n))) return '0';
  return Number(n).toLocaleString('tr-TR');
}

export function rowTotal(row) {
  if (row.total != null && row.total !== '' && !Number.isNaN(Number(row.total))) {
    return Number(row.total);
  }
  return (Number(row.male) || 0) + (Number(row.female) || 0);
}

export function normalizeTr(str) {
  return String(str || '')
    .toLocaleLowerCase('tr-TR')
    .normalize('NFC')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseServiceYears(yearsStr) {
  const m = String(yearsStr || '').match(/(\d+)/);
  return m ? parseInt(m[1], 10) : 0;
}

export function matchesServiceBucket(yearsNum, bucket) {
  if (!bucket) return true;
  if (bucket === '0-5') return yearsNum >= 0 && yearsNum <= 5;
  if (bucket === '6-10') return yearsNum >= 6 && yearsNum <= 10;
  if (bucket === '11-15') return yearsNum >= 11 && yearsNum <= 15;
  if (bucket === '16+') return yearsNum >= 16;
  return true;
}

export const grandStaffTotal = administrativeStaffUnits.reduce(
  (sum, row) => sum + rowTotal(row),
  0,
);

export const genderTotals = administrativeStaffUnits.reduce(
  (acc, r) => {
    acc.male += Number(r.male) || 0;
    acc.female += Number(r.female) || 0;
    return acc;
  },
  { male: 0, female: 0 },
);
