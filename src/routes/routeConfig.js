export const LOGIN_PATH = '/login';
export const DASHBOARD_PATH = '/dashboard';
export const STUDENT_OVERVIEW_PATH = '/ogrenci-yonetimi/genel';
export const STUDENT_FACULTIES_PATH = '/ogrenci-yonetimi/fakulteler';
export const STUDENT_DEPARTMENTS_PATH = '/ogrenci-yonetimi/bolumler';
export const STUDENT_TURKEY_MAP_PATH = '/ogrenci-yonetimi/turkiye-haritasi';
export const STUDENT_INTERNATIONAL_MAP_PATH = '/ogrenci-yonetimi/uluslararasi-harita';
export const STUDENT_GRADUATES_PATH = '/ogrenci-yonetimi/mezun';
export const ACADEMIC_STAFF_PATH = '/akademik-kadro';
export const HR_OVERVIEW_PATH = '/insan-kaynaklari';
export const HR_ACADEMIC_PATH = '/insan-kaynaklari/akademik';
export const HR_ADMINISTRATIVE_PATH = '/insan-kaynaklari/idari';
export const FACULTIES_DEPARTMENTS_PATH = '/fakulteler-bolumler';
export const PUBLICATIONS_PATH = '/akademik-yayinlar';
export const PROJECTS_PATH = '/projeler';
export const SCHOLARSHIP_PATH = '/surdurulebilirlik/burs';
export const DORMITORY_PATH = '/surdurulebilirlik/yurt';
export const LODGING_PATH = '/surdurulebilirlik/lojman';
export const CAFETERIA_PATH = '/surdurulebilirlik/yemekhane';
export const PARKING_PATH = '/surdurulebilirlik/otopark';
export const DONATION_PATH = '/surdurulebilirlik/bagis';
export const CONSUMPTION_PATH = '/surdurulebilirlik/tuketim';
export const EVENT_PATH = '/surdurulebilirlik/etkinlik';
export const ASSETS_PATH = '/varliklar';
export const FINANCE_INCOME_PATH = '/finans/gelir';
export const FINANCE_EXPENSE_PATH = '/finans/gider';
export const FINANCE_ADMINISTRATIVE_PATH = '/finans/idari-mali';
export const REPORTING_PATH = '/raporlama-analiz';
export const SYSTEM_ACCOUNT_PATH = '/sistem-ayarlari/hesap';
export const SYSTEM_ROLES_PATH = '/sistem-ayarlari/roller';
export const SYSTEM_UNIVERSITY_PATH = '/sistem-ayarlari/universite';
export const SYSTEM_DATA_PATH = '/sistem-ayarlari/veri';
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
    path: STUDENT_GRADUATES_PATH,
    name: 'Mezun Sayısı',
    title: 'Mezun',
    subtitle: 'Mezun sayısı ve derece dağılımı',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Öğrenci Yönetimi' },
      { label: 'Mezun Sayısı' },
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
  {
    path: PUBLICATIONS_PATH,
    name: 'Akademik Yayınlar',
    title: 'Akademik Yayınlar',
    subtitle: 'Yayın türleri, sayıları ve akademik performans analizi',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Akademik Yayınlar' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: PROJECTS_PATH,
    name: 'Projeler',
    title: 'Projeler',
    subtitle: 'Üniversite projeleri, yürütücüler ve proje durumları',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Projeler' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: SCHOLARSHIP_PATH,
    name: 'Burs Verileri',
    title: 'Burs Verileri',
    subtitle: 'Öğrenci burs takip ve yönetim sistemi',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Sürdürülebilirlik' },
      { label: 'Burs Verileri' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: DORMITORY_PATH,
    name: 'Yurt Verileri',
    title: 'Yurt Verileri',
    subtitle: 'Kampüs yurt doluluk ve kapasite takibi',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Sürdürülebilirlik' },
      { label: 'Yurt Verileri' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: LODGING_PATH,
    name: 'Lojman Verileri',
    title: 'Lojman Verileri',
    subtitle: 'Personel lojman kapasite ve kullanım takibi',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Sürdürülebilirlik' },
      { label: 'Lojman Verileri' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: CAFETERIA_PATH,
    name: 'Yemekhane Verileri',
    title: 'Yemekhane Verileri',
    subtitle: 'Kampüs yemekhane geçiş ve gelir takibi',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Sürdürülebilirlik' },
      { label: 'Yemekhane Verileri' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: PARKING_PATH,
    name: 'Otopark Verileri',
    title: 'Otopark Verileri',
    subtitle: 'Kampüs otopark giriş-çıkış ve gelir takibi',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Sürdürülebilirlik' },
      { label: 'Otopark Verileri' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: DONATION_PATH,
    name: 'Bağış Verileri',
    title: 'Bağış Verileri',
    subtitle: 'Üniversite bağış ve bağışçı takip sistemi',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Sürdürülebilirlik' },
      { label: 'Bağış Verileri' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: CONSUMPTION_PATH,
    name: 'Tüketim Verileri',
    title: 'Tüketim Verileri',
    subtitle: 'Kampüs elektrik, su ve doğalgaz tüketim takibi',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Sürdürülebilirlik' },
      { label: 'Tüketim Verileri' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: EVENT_PATH,
    name: 'Etkinlik Verileri',
    title: 'Etkinlik Verileri',
    subtitle: 'Kampüs etkinlik, tür ve mekan takibi',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Sürdürülebilirlik' },
      { label: 'Etkinlik Verileri' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: ASSETS_PATH,
    name: 'Varlıklar',
    title: 'Varlıklar',
    subtitle: 'Kampüs taşınmaz, alan ve laboratuvar varlık yönetimi',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Varlıklar' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: FINANCE_INCOME_PATH,
    name: 'Gelir Verileri',
    title: 'Gelir Verileri',
    subtitle: 'Teşebbüs, bağış ve diğer gelir takibi',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Finans' },
      { label: 'Gelir Verileri' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: FINANCE_EXPENSE_PATH,
    name: 'Gider Verileri',
    title: 'Gider Verileri',
    subtitle: 'Ödenek, harcama ve kalan ödenek takibi',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Finans' },
      { label: 'Gider Verileri' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: FINANCE_ADMINISTRATIVE_PATH,
    name: 'İdari ve Mali Veriler',
    title: 'İdari ve Mali Veriler',
    subtitle: 'Borç ve alacak takibi',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Finans' },
      { label: 'İdari ve Mali Veriler' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: REPORTING_PATH,
    name: 'Raporlama & Analiz',
    title: 'Raporlama & Analiz',
    subtitle: '',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Raporlama & Analiz' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: SYSTEM_ACCOUNT_PATH,
    name: 'Hesap Ayarları',
    title: 'Hesap Ayarları',
    subtitle: 'Kişisel şifrenizi, güvenlik doğrulamasını ve oturum işlemlerini yönetin.',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Sistem Ayarları' },
      { label: 'Hesap Ayarları' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: SYSTEM_ROLES_PATH,
    name: 'Rol & Yetki Yönetimi',
    title: 'Rol & Yetki Yönetimi',
    subtitle:
      'Organizasyon hiyerarşisinde rolleri genişletin, kişileri listeleyin ve detaydan erişim/raporlama yetkilerini yönetin.',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Sistem Ayarları' },
      { label: 'Rol & Yetki Yönetimi' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: SYSTEM_UNIVERSITY_PATH,
    name: 'Üniversite Bilgileri',
    title: 'Üniversite Bilgileri',
    subtitle: 'Kurumunuzun resmi adı, iletişim kanalları ve adres verilerini güncelleyin.',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Sistem Ayarları' },
      { label: 'Üniversite Bilgileri' },
    ],
    layout: 'main',
    protected: true,
    showPageChrome: true,
  },
  {
    path: SYSTEM_DATA_PATH,
    name: 'Veri Yönetimi',
    title: 'Veri Yönetimi',
    subtitle: 'Sistem yedeklerini takip edin ve verilerinizi dışa aktarma işlemlerini yürütün.',
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: 'Sistem Ayarları' },
      { label: 'Veri Yönetimi' },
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
      showPageChrome: route.showPageChrome !== false,
      breadcrumb: route.breadcrumb ?? [
        { label: 'Ana Sayfa', path: DASHBOARD_PATH },
        { label: route.title ?? route.name ?? DEFAULT_PAGE_TITLE },
      ],
    };
  }

  return {
    title: DEFAULT_PAGE_TITLE,
    subtitle: '',
    showPageChrome: true,
    breadcrumb: [
      { label: 'Ana Sayfa', path: DASHBOARD_PATH },
      { label: DEFAULT_PAGE_TITLE },
    ],
  };
}
