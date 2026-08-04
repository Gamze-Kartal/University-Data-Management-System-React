import { PERMISSIONS } from './permissionConfig';

/**
 * Sidebar menü yapılandırması.
 * defaultOpen: false — menü ağaçları başlangıçta kapalıdır.
 * Ana menü permission'ı, children erişimini otomatik açmaz; her child kendi permission değerine sahiptir.
 */
export const menuConfig = [
  {
    id: 'dashboard',
    label: 'Dashboard',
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
        label: 'Genel Bakış',
        path: '/ogrenci-yonetimi/genel',
        permission: PERMISSIONS.STUDENT_OVERVIEW_VIEW,
      },
      {
        id: 'student-faculties',
        label: 'Fakülteler',
        path: '/ogrenci-yonetimi/fakulteler',
        permission: PERMISSIONS.STUDENT_FACULTIES_VIEW,
      },
      {
        id: 'student-departments',
        label: 'Bölümler',
        path: '/ogrenci-yonetimi/bolumler',
        permission: PERMISSIONS.STUDENT_DEPARTMENTS_VIEW,
      },
      {
        id: 'student-map-turkey',
        label: 'Türkiye Haritası',
        path: '/ogrenci-yonetimi/turkiye-haritasi',
        permission: PERMISSIONS.STUDENT_MAP_TURKEY_VIEW,
      },
      {
        id: 'student-map-international',
        label: 'Uluslararası Harita',
        path: '/ogrenci-yonetimi/uluslararasi-harita',
        permission: PERMISSIONS.STUDENT_MAP_INTERNATIONAL_VIEW,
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
        label: 'Akademik',
        path: '/insan-kaynaklari/akademik',
        permission: PERMISSIONS.HUMAN_RESOURCES_ACADEMIC_VIEW,
      },
      {
        id: 'human-resources-administrative',
        label: 'İdari',
        path: '/insan-kaynaklari/idari',
        permission: PERMISSIONS.HUMAN_RESOURCES_ADMINISTRATIVE_VIEW,
      },
    ],
  },
  {
    id: 'academic-staff',
    label: 'Akademik Kadro',
    icon: 'academic-staff',
    path: '/akademik-kadro',
    permission: PERMISSIONS.ACADEMIC_STAFF_VIEW,
  },
  {
    id: 'faculties-departments',
    label: 'Fakülteler ve Bölümler',
    icon: 'faculties',
    path: '/fakulteler-bolumler',
    permission: PERMISSIONS.FACULTIES_DEPARTMENTS_VIEW,
  },
  {
    id: 'publications',
    label: 'Akademik Yayınlar',
    icon: 'publications',
    path: '/akademik-yayinlar',
    permission: PERMISSIONS.PUBLICATIONS_VIEW,
  },
  {
    id: 'projects',
    label: 'Projeler',
    icon: 'projects',
    path: '/projeler',
    permission: PERMISSIONS.PROJECTS_VIEW,
  },
  {
    id: 'scholarship',
    label: 'Burs',
    icon: 'scholarship',
    path: '/burs',
    permission: PERMISSIONS.SCHOLARSHIP_VIEW,
  },
  {
    id: 'donation',
    label: 'Bağış',
    icon: 'donation',
    path: '/bagis',
    permission: PERMISSIONS.DONATION_VIEW,
  },
  {
    id: 'event',
    label: 'Etkinlik',
    icon: 'event',
    path: '/etkinlik',
    permission: PERMISSIONS.EVENT_VIEW,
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
        label: 'Gelir',
        path: '/finans/gelir',
        permission: PERMISSIONS.FINANCE_INCOME_VIEW,
      },
      {
        id: 'finance-expense',
        label: 'Gider',
        path: '/finans/gider',
        permission: PERMISSIONS.FINANCE_EXPENSE_VIEW,
      },
    ],
  },
  {
    id: 'system-settings',
    label: 'Sistem Ayarları',
    icon: 'settings',
    permission: PERMISSIONS.SYSTEM_VIEW,
    defaultOpen: false,
    children: [
      {
        id: 'system-users',
        label: 'Kullanıcılar',
        path: '/sistem-ayarlari/kullanicilar',
        permission: PERMISSIONS.SYSTEM_USERS_VIEW,
      },
      {
        id: 'system-roles',
        label: 'Roller',
        path: '/sistem-ayarlari/roller',
        permission: PERMISSIONS.SYSTEM_ROLES_VIEW,
      },
      {
        id: 'system-permissions',
        label: 'Yetkilendirme',
        path: '/sistem-ayarlari/yetkilendirme',
        permission: PERMISSIONS.SYSTEM_PERMISSIONS_VIEW,
      },
    ],
  },
];
