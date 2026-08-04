export const LOGIN_PATH = '/login';
export const DASHBOARD_PATH = '/dashboard';
export const STUDENT_OVERVIEW_PATH = '/ogrenci-yonetimi/genel';
export const STUDENT_FACULTIES_PATH = '/ogrenci-yonetimi/fakulteler';
export const STUDENT_DEPARTMENTS_PATH = '/ogrenci-yonetimi/bolumler';
export const STUDENT_TURKEY_MAP_PATH = '/ogrenci-yonetimi/turkiye-haritasi';
export const STUDENT_INTERNATIONAL_MAP_PATH = '/ogrenci-yonetimi/uluslararasi-harita';
export const ACADEMIC_STAFF_PATH = '/akademik-kadro';
export const HR_OVERVIEW_PATH = '/insan-kaynaklari';
export const HR_ACADEMIC_PATH = '/insan-kaynaklari/akademik';
export const HR_ADMINISTRATIVE_PATH = '/insan-kaynaklari/idari';
export const FACULTIES_DEPARTMENTS_PATH = '/fakulteler-bolumler';
export const DEFAULT_AUTHENTICATED_PATH = DASHBOARD_PATH;

export const DEFAULT_PAGE_TITLE = 'Sayfa';

/**
 * Merkezi route tanımları.
 * title / breadcrumb alanları PageHeader ve Breadcrumb bileşenleri tarafından kullanılır.
 */
export const routeConfig = [
  {
    path: LOGIN_PATH,
    name: 'Giriş',
    layout: 'auth',
    protected: false,
    showPageChrome: false,
  },
  {
    path: DASHBOARD_PATH,
    name: 'Ana Ekran',
    title: 'Dashboard',
    subtitle: 'Rezervasyon, onay ve doluluk özeti.',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Genel Dashboard' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: STUDENT_OVERVIEW_PATH,
    name: 'Genel Bakış',
    title: 'Öğrenci Yönetimi',
    subtitle: 'Öğrenci verileri, dağılımlar ve akademik durum analizi',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Öğrenci Yönetimi' },
      { label: 'Genel Bakış' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: STUDENT_FACULTIES_PATH,
    name: 'Fakülteler',
    title: 'Fakülteler ve Sınıf Dağılımı',
    subtitle: 'Fakülteye göre cinsiyet ve sınıf bazında öğrenci sayıları',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Öğrenci Yönetimi' },
      { label: 'Fakülteler' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: STUDENT_DEPARTMENTS_PATH,
    name: 'Bölümler',
    title: 'Bölümlere Göre Öğrenci Sayısı',
    subtitle: 'Lisans, yüksek lisans ve doktora bölüm analizi',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Öğrenci Yönetimi' },
      { label: 'Bölümler' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: STUDENT_TURKEY_MAP_PATH,
    name: 'Türkiye Haritası',
    title: 'İl ve Bölge Bazında Öğrenci Dağılımı',
    subtitle: 'Türkiye genelinde öğrenci kaynak illeri ve bölgeler',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Öğrenci Yönetimi' },
      { label: 'Türkiye Haritası' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: STUDENT_INTERNATIONAL_MAP_PATH,
    name: 'Uluslararası Harita',
    title: 'Uluslararası Öğrenci',
    subtitle: 'Yabancı öğrenci dağılımı',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Öğrenci Yönetimi' },
      { label: 'Uluslararası Harita' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: ACADEMIC_STAFF_PATH,
    name: 'Akademik Kadro',
    title: 'Akademik Kadro',
    subtitle: 'Akademik personel dağılımı ve kadro bilgileri',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Akademik Kadro' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: HR_OVERVIEW_PATH,
    name: 'İnsan Kaynakları',
    title: 'İnsan Kaynakları',
    subtitle: 'Akademik ve idari personel özeti',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'İnsan Kaynakları' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: HR_ACADEMIC_PATH,
    name: 'Akademik Personel',
    title: 'Akademik Personel',
    subtitle: 'Akademik personel dağılımı ve kadro bilgileri',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'İnsan Kaynakları', path: HR_OVERVIEW_PATH },
      { label: 'Akademik' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: HR_ADMINISTRATIVE_PATH,
    name: 'İdari Personel',
    title: 'İdari Personel',
    subtitle: 'İdari personel bilgileri ve birim dağılımları',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'İnsan Kaynakları', path: HR_OVERVIEW_PATH },
      { label: 'İdari' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: FACULTIES_DEPARTMENTS_PATH,
    name: 'Fakülteler ve Bölümler',
    title: 'Fakülteler ve Bölümler',
    subtitle: 'Akademik birimler, fakülteler ve bölüm dağılımları',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Fakülteler ve Bölümler' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
];

/**
 * Aktif pathname için sayfa başlığı ve breadcrumb meta bilgisini döndürür.
 * Login ve showPageChrome: false olan route'larda null döner.
 */
export function getPageMetaByPath(pathname) {
  const route = routeConfig.find((item) => item.path === pathname);

  if (route?.showPageChrome === false || pathname === LOGIN_PATH) {
    return null;
  }

  if (route) {
    return {
      title: route.title ?? route.name ?? DEFAULT_PAGE_TITLE,
      subtitle: route.subtitle ?? '',
      breadcrumb: route.breadcrumb ?? [
        { label: 'Ana Sayfa', path: DASHBOARD_PATH },
        { label: route.title ?? route.name ?? DEFAULT_PAGE_TITLE },
      ],
    };
  }

  return {
    title: DEFAULT_PAGE_TITLE,
    subtitle: '',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: DEFAULT_PAGE_TITLE },
    ],
  };
}
