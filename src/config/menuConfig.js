import { PERMISSIONS } from './permissionConfig';

/**
 * Sidebar menü yapılandırması.
 * defaultOpen: false — menü ağaçları başlangıçta kapalıdır.
 * Ana menü permission'ı, children erişimini otomatik açmaz; her child kendi permission değerine sahiptir.
 */
export const menuConfig = [
  {
    id: 'dashboard',
    label: 'Genel Dashboard',
    icon: 'dashboard',
    path: '/dashboard',
    permission: PERMISSIONS.DASHBOARD_VIEW,
  },
  {
    id: 'student-management',
    label: 'Öğrenci Yönetimi',
    icon: 'students',
    permission: PERMISSIONS.STUDENT_VIEW,
    defaultOpen: false,
    children: [
      {
        id: 'student-overview',
        label: 'Toplam öğrenci sayısı',
        path: '/ogrenci-yonetimi/genel',
        permission: PERMISSIONS.STUDENT_OVERVIEW_VIEW,
      },
      {
        id: 'student-departments',
        label: 'Bölümlere göre öğrenci sayısı',
        path: '/ogrenci-yonetimi/bolumler',
        permission: PERMISSIONS.STUDENT_DEPARTMENTS_VIEW,
      },
      {
        id: 'student-map-turkey',
        label: 'İl ve bölge bazında öğrenci dağılımı',
        path: '/ogrenci-yonetimi/turkiye-haritasi',
        permission: PERMISSIONS.STUDENT_MAP_TURKEY_VIEW,
      },
      {
        id: 'student-map-international',
        label: 'Uluslararası öğrenci dağılımı',
        path: '/ogrenci-yonetimi/uluslararasi-harita',
        permission: PERMISSIONS.STUDENT_MAP_INTERNATIONAL_VIEW,
      },
      {
        id: 'student-class',
        label: 'Sınıf bazında öğrenci sayısı',
        path: '/ogrenci-yonetimi/fakulteler',
        permission: PERMISSIONS.STUDENT_FACULTIES_VIEW,
      },
      {
        id: 'student-graduates',
        label: 'Mezun Sayısı',
        path: '/ogrenci-yonetimi/mezun',
        permission: PERMISSIONS.STUDENT_GRADUATES_VIEW,
      },
    ],
  },
  {
    id: 'human-resources',
    label: 'İnsan Kaynakları',
    icon: 'human-resources',
    permission: PERMISSIONS.HUMAN_RESOURCES_VIEW,
    defaultOpen: false,
    children: [
      {
        id: 'human-resources-academic',
        label: 'Akademik Personel',
        path: '/insan-kaynaklari/akademik',
        permission: PERMISSIONS.HUMAN_RESOURCES_ACADEMIC_VIEW,
      },
      {
        id: 'human-resources-administrative',
        label: 'İdari Personel',
        path: '/insan-kaynaklari/idari',
        permission: PERMISSIONS.HUMAN_RESOURCES_ADMINISTRATIVE_VIEW,
      },
    ],
  },
  {
    id: 'faculties-departments',
    label: 'Fakülte & Bölümler',
    icon: 'faculties',
    path: '/fakulteler-bolumler',
    permission: PERMISSIONS.FACULTIES_DEPARTMENTS_VIEW,
  },
  {
    id: 'publications-projects',
    label: 'Yayınlar & Projeler',
    icon: 'publications',
    permission: PERMISSIONS.PUBLICATIONS_PROJECTS_VIEW,
    defaultOpen: false,
    children: [
      {
        id: 'publications',
        label: 'Akademik Yayınlar',
        path: '/akademik-yayinlar',
        permission: PERMISSIONS.PUBLICATIONS_VIEW,
      },
      {
        id: 'projects',
        label: 'Projeler',
        path: '/projeler',
        permission: PERMISSIONS.PROJECTS_VIEW,
      },
    ],
  },
  {
    id: 'sustainability',
    label: 'Sürdürülebilirlik',
    icon: 'sustainability',
    permission: PERMISSIONS.SUSTAINABILITY_VIEW,
    defaultOpen: false,
    children: [
      {
        id: 'scholarship',
        label: 'Burs Verileri',
        path: '/surdurulebilirlik/burs',
        permission: PERMISSIONS.SCHOLARSHIP_VIEW,
      },
      {
        id: 'dormitory',
        label: 'Yurt Verileri',
        path: '/surdurulebilirlik/yurt',
        permission: PERMISSIONS.DORMITORY_VIEW,
      },
      {
        id: 'lodging',
        label: 'Lojman Verileri',
        path: '/surdurulebilirlik/lojman',
        permission: PERMISSIONS.LODGING_VIEW,
      },
      {
        id: 'cafeteria',
        label: 'Yemekhane Verileri',
        path: '/surdurulebilirlik/yemekhane',
        permission: PERMISSIONS.CAFETERIA_VIEW,
      },
      {
        id: 'parking',
        label: 'Otopark Verileri',
        path: '/surdurulebilirlik/otopark',
        permission: PERMISSIONS.PARKING_VIEW,
      },
      {
        id: 'donation',
        label: 'Bağış Verileri',
        path: '/surdurulebilirlik/bagis',
        permission: PERMISSIONS.DONATION_VIEW,
      },
      {
        id: 'consumption',
        label: 'Tüketim Verileri',
        path: '/surdurulebilirlik/tuketim',
        permission: PERMISSIONS.CONSUMPTION_VIEW,
      },
      {
        id: 'event',
        label: 'Etkinlik Verileri',
        path: '/surdurulebilirlik/etkinlik',
        permission: PERMISSIONS.EVENT_VIEW,
      },
    ],
  },
  {
    id: 'assets',
    label: 'Varlıklar',
    icon: 'assets',
    path: '/varliklar',
    permission: PERMISSIONS.ASSETS_VIEW,
  },
  {
    id: 'finance',
    label: 'Finans',
    icon: 'finance',
    permission: PERMISSIONS.FINANCE_VIEW,
    defaultOpen: false,
    children: [
      {
        id: 'finance-income',
        label: 'Gelir Verileri',
        path: '/finans/gelir',
        permission: PERMISSIONS.FINANCE_INCOME_VIEW,
      },
      {
        id: 'finance-expense',
        label: 'Gider Verileri',
        path: '/finans/gider',
        permission: PERMISSIONS.FINANCE_EXPENSE_VIEW,
      },
      {
        id: 'finance-administrative',
        label: 'İdari ve Mali Veriler',
        path: '/finans/idari-mali',
        permission: PERMISSIONS.FINANCE_ADMINISTRATIVE_VIEW,
      },
    ],
  },
  {
    id: 'reporting',
    label: 'Raporlama & Analiz',
    icon: 'reporting',
    path: '/raporlama-analiz',
    permission: PERMISSIONS.REPORTING_VIEW,
  },
  {
    id: 'system-settings',
    label: 'Sistem Ayarları',
    icon: 'settings',
    permission: PERMISSIONS.SYSTEM_VIEW,
    defaultOpen: false,
    children: [
      {
        id: 'system-account',
        label: 'Hesap Ayarları',
        path: '/sistem-ayarlari/hesap',
        permission: PERMISSIONS.SYSTEM_ACCOUNT_VIEW,
      },
      {
        id: 'system-roles',
        label: 'Rol & Yetki Yönetimi',
        path: '/sistem-ayarlari/roller',
        permission: PERMISSIONS.SYSTEM_ROLES_VIEW,
      },
      {
        id: 'system-university',
        label: 'Üniversite Bilgileri',
        path: '/sistem-ayarlari/universite',
        permission: PERMISSIONS.SYSTEM_UNIVERSITY_VIEW,
      },
      {
        id: 'system-data',
        label: 'Veri Yönetimi',
        path: '/sistem-ayarlari/veri',
        permission: PERMISSIONS.SYSTEM_DATA_VIEW,
      },
    ],
  },
];
