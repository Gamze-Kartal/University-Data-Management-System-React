```

```

```
# University Data Management System – React Architecture

## 1. Amaç

Bu doküman, University Data Management System React projesinin teknik mimari kurallarını tanımlar.

Projede yapılacak tüm geliştirmeler:

- `UI_RULES.md`
- `ARCHITECTURE.md`

dosyalarına uygun olmalıdır.

`UI_RULES.md` görsel standartları, `ARCHITECTURE.md` ise kod, klasör, yönlendirme, menü ve yetkilendirme yapısını belirler.

---

# 2. Kullanılan Teknolojiler

## Frontend

- React
- Vite
- JavaScript
- React Router
- CSS
- JSON tabanlı geçici veriler

## Gelecekte Eklenecek Yapılar

- REST API
- Backend
- Veritabanı
- JWT tabanlı kimlik doğrulama
- Gerçek kullanıcı ve yetki yönetimi

Backend tamamlanana kadar uygulama mock kullanıcılar ve yerel JSON verileriyle çalışabilir.

---

# 3. Temel Uygulama Mimarisi

Uygulama aşağıdaki temel yapı üzerinden çalışmalıdır:

```text
App
│
├── Router
│
├── AuthLayout
│   └── Login
│
└── MainLayout
    ├── Sidebar
    ├── Navbar
    ├── Breadcrumb
    ├── Page Header
    ├── Content
    └── Footer
```

Login sayfası `AuthLayout` kullanmalıdır.

Yönetim sistemi içindeki tüm sayfalar `MainLayout` kullanmalıdır.

---

# 4. Klasör Yapısı

```

```

```
src/
│
├── assets/
│   ├── images/
│   ├── icons/
│   ├── maps/
│   └── logos/
│
├── components/
│   ├── common/
│   ├── layout/
│   ├── cards/
│   ├── tables/
│   ├── charts/
│   ├── forms/
│   ├── filters/
│   └── modals/
│
├── layouts/
│   ├── AuthLayout.jsx
│   └── MainLayout.jsx
│
├── pages/
│   ├── auth/
│   ├── dashboard/
│   ├── ogrenci-yonetimi/
│   ├── insan-kaynaklari/
│   ├── akademik-kadro/
│   ├── fakulteler-bolumler/
│   ├── akademik-yayinlar/
│   ├── projeler/
│   ├── burs/
│   ├── bagis/
│   ├── etkinlik/
│   ├── finans/
│   ├── sistem-ayarlari/
│   ├── kullanici-yonetimi/
│   └── yetkilendirme/
│
├── routes/
│   ├── AppRoutes.jsx
│   ├── ProtectedRoute.jsx
│   └── routeConfig.js
│
├── config/
│   ├── menuConfig.js
│   ├── roleConfig.js
│   └── permissionConfig.js
│
├── context/
│   ├── AuthContext.jsx
│   ├── ThemeContext.jsx
│   └── SidebarContext.jsx
│
├── hooks/
│   ├── useAuth.js
│   ├── usePermission.js
│   └── useLocalStorage.js
│
├── services/
│   ├── api.js
│   ├── authService.js
│   ├── studentService.js
│   └── userService.js
│
├── data/
│   ├── mockUsers.js
│   ├── mockStudents.js
│   └── dashboardData.js
│
├── utils/
│   ├── permissionUtils.js
│   ├── formatUtils.js
│   └── validationUtils.js
│
├── styles/
│   ├── variables.css
│   ├── global.css
│   ├── layout.css
│   └── responsive.css
│
├── App.jsx
├── main.jsx
└── index.css
```

Her dosya kendi sorumluluğunu taşımalıdır. Aynı dosya içerisinde ilgisiz birden fazla sistem oluşturulmamalıdır.

---

# 5. Sayfa Yönlendirme Yapısı

Temel route yapısı aşağıdaki gibi olmalıdır:

```

```

```
/login

/dashboard

/ogrenci-yonetimi
/ogrenci-yonetimi/genel
/ogrenci-yonetimi/fakulteler
/ogrenci-yonetimi/bolumler
/ogrenci-yonetimi/turkiye-haritasi
/ogrenci-yonetimi/uluslararasi-harita

/insan-kaynaklari
/insan-kaynaklari/akademik
/insan-kaynaklari/idari

/akademik-kadro

/fakulteler-bolumler

/akademik-yayinlar

/projeler

/burs
/bagis
/etkinlik

/finans
/finans/gelir
/finans/gider

/sistem-ayarlari
/sistem-ayarlari/kullanicilar
/sistem-ayarlari/roller
/sistem-ayarlari/yetkilendirme
```

Her sayfanın benzersiz bir URL adresi olmalıdır.

Menü bağlantıları ile route adresleri birebir uyumlu olmalıdır.

Sayfa geçişlerinde `window.location.href` kullanılmamalıdır.

React Router bileşenleri kullanılmalıdır:

- `Link` 
- `NavLink` 
- `Navigate` 
- `Outlet` 
- `useNavigate` 

---

# 6. Layout Sistemi

## AuthLayout

Yalnızca giriş ve kimlik doğrulama sayfalarında kullanılmalıdır.

AuthLayout içerisinde Sidebar veya yönetim Navbar'ı bulunmamalıdır.

## MainLayout

Yönetim sistemi içindeki tüm sayfaların ortak yapısıdır.

Şunları içermelidir:

-  Sidebar 
-  Üst Navbar 
-  Sayfa başlığı 
-  Breadcrumb 
-  Ana içerik alanı 
-  Gerekirse Footer 
-  Mobil menü kontrolü 

Sayfa içerikleri `Outlet` üzerinden gösterilmelidir.

MainLayout içerisinde sayfaya özel tablo, grafik veya veri yazılmamalıdır.

---

# 7. Component Kuralları

Tekrar kullanılan her arayüz bölümü component haline getirilmelidir.

Örnek ortak componentler:

```

```

```
Sidebar
Navbar
Breadcrumb
PageHeader
StatCard
DataTable
SearchInput
FilterPanel
Modal
ConfirmDialog
LoadingSpinner
EmptyState
ErrorMessage
PermissionGate
```

Bir component:

-  Tek bir temel sorumluluğa sahip olmalıdır. 
-  Props ile yönetilmelidir. 
-  Sayfaya özel sabit veriler taşımamalıdır. 
-  Başka sayfalarda kullanılabilecek şekilde tasarlanmalıdır. 
-  Gereksiz yere çok büyük olmamalıdır. 

---

# 8. Menü Yapısı

Sidebar menüsü tek tek JSX içine sabit olarak yazılmamalıdır.

Menü yapısı `menuConfig.js` dosyasından üretilmelidir.

Örnek:

```

```

```
{
  id: "student-management",
  label: "Öğrenci Yönetimi",
  icon: "students",
  permission: "student.view",
  children: [
    {
      id: "student-overview",
      label: "Genel Bakış",
      path: "/ogrenci-yonetimi/genel",
      permission: "student.overview.view"
    },
    {
      id: "student-faculties",
      label: "Fakülteler",
      path: "/ogrenci-yonetimi/fakulteler",
      permission: "student.faculties.view"
    }
  ]
}
```

Menü kuralları:

-  Ana menü ve alt menüler ayrı yetkilere sahip olmalıdır. 
-  Ana menü yetkisi verilmesi, otomatik olarak tüm alt menüleri açmamalıdır. 
-  Kullanıcının yetkisi olmayan alt menü görünmemelidir. 
-  Alt menülerin açık veya kapalı durumu Sidebar state’i ile yönetilmelidir. 
-  Sayfa ilk açıldığında menü ağaçları kapalı başlamalıdır. 
-  Aktif sayfaya ait menü görsel olarak belirtilmelidir. 

---

# 9. Rol ve Yetkilendirme Sistemi

Yetkilendirme yalnızca rol adına göre yapılmamalıdır.

Sistem iki ayrı kavram kullanmalıdır:

```

```

```
Role
Permission
```

## Rol Örnekleri

```

```

```
rector
general_secretary
deputy_general_secretary
department_head
administrative_staff
academic_staff
system_admin
```

## Yetki Örnekleri

```

```

```
dashboard.view

student.view
student.overview.view
student.faculties.view
student.departments.view
student.map.turkey.view
student.map.international.view

human_resources.view
human_resources.academic.view
human_resources.administrative.view

publications.view
projects.view

finance.view
finance.income.view
finance.expense.view

system.users.view
system.users.create
system.users.edit
system.users.delete

system.roles.view
system.permissions.view
system.permissions.edit
```

## Temel Kural

Bir kullanıcının ana menüye erişebilmesi, o menünün tüm alt sayfalarına erişebileceği anlamına gelmez.

Her alt sayfa kendi permission değerine sahip olmalıdır.

Örnek kullanıcı:

```

```

```
{
  id: 1,
  name: "Örnek Kullanıcı",
  role: "department_head",
  permissions: [
    "dashboard.view",
    "student.view",
    "student.overview.view",
    "student.faculties.view"
  ]
}
```

Bu kullanıcı Öğrenci Yönetimi ana menüsünü görebilir fakat yalnızca izin verilen alt sayfalara erişebilir.

---

# 10. Yetki Kontrol Katmanları

Yetkilendirme üç katmanda yapılmalıdır.

## 1. Menü Kontrolü

Kullanıcının yetkisi olmayan menü ve alt menüler gösterilmemelidir.

## 2. Route Kontrolü

Kullanıcı adres çubuğuna URL yazarak yetkisiz sayfaya girememelidir.

Bu işlem `ProtectedRoute` üzerinden yapılmalıdır.

## 3. Component ve İşlem Kontrolü

Sayfaya erişebilen kullanıcının her işlemi yapabileceği varsayılmamalıdır.

Örnek:

```

```

```
student.view
student.create
student.edit
student.delete
```

Bir kullanıcı öğrenci listesini görebilir fakat düzenleme veya silme yetkisine sahip olmayabilir.

Butonlar permission kontrolü ile gösterilmelidir.

---

# 11. Auth Sistemi

Kimlik doğrulama bilgileri `AuthContext` üzerinden yönetilmelidir.

AuthContext aşağıdaki bilgileri sağlamalıdır:

```

```

```
user
isAuthenticated
permissions
login
logout
hasPermission
```

Backend bağlantısı gelene kadar mock kullanıcı kullanılabilir.

Geçici kullanıcı bilgisi localStorage içinde tutulabilir.

Ancak hassas veya gerçek kullanıcı parolaları localStorage içinde tutulmamalıdır.

JWT entegrasyonu geldiğinde:

-  Token backend tarafından oluşturulmalıdır. 
-  Token API isteklerinde gönderilmelidir. 
-  Süresi dolan token için kullanıcı login sayfasına yönlendirilmelidir. 

---

# 12. State Yönetimi

İlk aşamada aşağıdaki yapılar yeterlidir:

- `useState` 
- `useEffect` 
-  Context API 
-  Custom hooks 

Aşağıdaki global durumlar Context ile yönetilebilir:

-  Giriş yapan kullanıcı 
-  Yetkiler 
-  Tema 
-  Sidebar açık/kapalı durumu 

Sayfaya özel filtre ve form verileri global state içine taşınmamalıdır.

Proje büyür ve karmaşıklaşırsa daha sonra farklı state yönetim araçları değerlendirilebilir.

---

# 13. API ve Service Yapısı

API istekleri doğrudan page veya component içinde dağınık şekilde yazılmamalıdır.

Servis dosyaları kullanılmalıdır.

Örnek:

```

```

```
studentService.getAllStudents();
studentService.getStudentById(id);
studentService.createStudent(data);
studentService.updateStudent(id, data);
studentService.deleteStudent(id);
```

Merkezi API yapılandırması `services/api.js` içinde tutulmalıdır.

Gelecekte kullanılacak örnek API adresi:

```

```

```
/api
```

Servis katmanında şu durumlar yönetilmelidir:

-  Loading 
-  Başarılı yanıt 
-  Hata 
-  Yetkisiz erişim 
-  Token süresinin dolması 
-  Sunucu bağlantı sorunu 

Backend hazır olana kadar servisler mock veriler döndürebilir.

---

# 14. Veri Yönetimi

Geçici veriler `src/data` altında tutulmalıdır.

Örnek:

```

```

```
mockUsers.js
mockStudents.js
dashboardData.js
menuItems.js
```

Component dosyalarının içine uzun veri listeleri yazılmamalıdır.

JSON verileri arayüzden ayrı tutulmalıdır.

Gerçek backend geldiğinde mock veriler servis çağrılarıyla değiştirilmelidir.

---

# 15. Form Kuralları

Formlar controlled component yapısında olmalıdır.

Input değerleri React state ile yönetilmelidir.

Şunlar kullanılmamalıdır:

```

```

```
document.getElementById
document.querySelector
inline onclick
```

Formlarda bulunması gereken temel durumlar:

-  Varsayılan durum 
-  Hatalı durum 
-  Disabled durum 
-  Loading durum 
-  Başarılı işlem durumu 

Validasyon kuralları tekrar kullanılabilir yardımcı fonksiyonlarda tutulmalıdır.

---

# 16. Tablo Kuralları

Tablolar tekrar kullanılabilir component yapısında hazırlanmalıdır.

Tablolarda gerektiğinde şu özellikler bulunmalıdır:

-  Arama 
-  Filtreleme 
-  Sıralama 
-  Sayfalama 
-  Detay görüntüleme 
-  Loading durumu 
-  Boş veri durumu 
-  Yatay scroll 
-  Responsive görünüm 

Tablo sütunları, içeriklerin birbirine taşmasını engelleyecek şekilde düzenlenmelidir.

Uzun metinlerde gerektiğinde:

-  Satır kırma 
-  Tooltip 
-  Maksimum genişlik 
-  Kısaltma 

kullanılmalıdır.

---

# 17. Harita ve Grafik Yapısı

Harita ve grafik componentleri sayfalardan ayrılmalıdır.

Örnek:

```

```

```
components/charts/StudentGenderChart.jsx
components/charts/FacultyDistributionChart.jsx
components/maps/TurkeyStudentMap.jsx
components/maps/InternationalStudentMap.jsx
```

Harita verileri component içine sabit yazılmamalıdır.

Veriler `data` veya `services` katmanından alınmalıdır.

Harita veya grafik yüklenemediğinde kullanıcıya boş ekran yerine açıklayıcı hata mesajı gösterilmelidir.

---

# 18. Stil ve Tema Sistemi

Tüm tasarım kuralları `UI_RULES.md` dosyasına uygun olmalıdır.

Ana renkler ve sık kullanılan ölçüler CSS değişkenleriyle tanımlanmalıdır.

Örnek:

```

```

```
:root {
  --color-primary: #5e72e4;
  --color-secondary: #f7fafc;
  --color-success: #2dce89;
  --color-info: #11cdef;
  --color-warning: #fb6340;
  --color-danger: #f5365c;
}
```

Aynı renk veya ölçü farklı dosyalarda tekrar tekrar sabit olarak yazılmamalıdır.

Ortak stiller:

```

```

```
variables.css
global.css
layout.css
responsive.css
```

dosyalarında yönetilmelidir.

Sayfaya özel CSS, ilgili sayfa veya module klasörü içinde tutulabilir.

---

# 19. Kodlama Kuralları

-  Component isimleri PascalCase olmalıdır. 
-  Fonksiyon ve değişken isimleri camelCase olmalıdır. 
-  Dosya isimleri yaptığı işle uyumlu olmalıdır. 
-  Kullanılmayan import bırakılmamalıdır. 
-  Console hataları temizlenmelidir. 
-  Aynı kod tekrar edilmemelidir. 
-  Uzun componentler daha küçük componentlere bölünmelidir. 
-  Dosyalar gereksiz yorumlarla doldurulmamalıdır. 
-  Kod içinde Türkçe karakter içeren değişken isimleri kullanılmamalıdır. 
-  Kullanıcıya gösterilen metinler Türkçe olabilir. 
-  Sahte veya çalışmayan import bırakılmamalıdır. 

---

# 20. Geliştirme Sırası

Proje aşağıdaki sırayla geliştirilmelidir:

1.  Temel klasör mimarisi 
2.  React Router 
3.  Route config 
4.  AuthContext 
5.  ProtectedRoute 
6.  Permission sistemi 
7.  Menü config 
8.  Sidebar 
9.  Navbar 
10.  MainLayout 
11.  Login 
12.  Dashboard 
13.  Öğrenci Yönetimi 
14.  İnsan Kaynakları 
15.  Akademik Kadro 
16.  Fakülteler ve Bölümler 
17.  Akademik Yayınlar 
18.  Projeler 
19.  Burs, Bağış ve Etkinlik 
20.  Finans 
21.  Sistem Ayarları 
22.  Gerçek backend API bağlantısı 

Bir aşama tamamlanmadan sonraki büyük aşamaya geçilmemelidir.

---

# 21. Git Kuralları

Her önemli geliştirme ayrı commit olarak kaydedilmelidir.

Örnek commit mesajları:

```

```

```
Create project architecture
Add React Router configuration
Add authentication context
Add permission-based route protection
Create sidebar menu structure
Create dashboard page
Convert student management module to React
```

Tek commit içinde birbirinden bağımsız çok fazla değişiklik yapılmamalıdır.

Kod çalıştırılmadan ve kontrol edilmeden push yapılmamalıdır.

---

# 22. Cursor İçin Zorunlu Kurallar

Cursor her görevden önce:

1. `UI_RULES.md` dosyasını okumalıdır. 
2. `ARCHITECTURE.md` dosyasını okumalıdır. 
3.  Mevcut klasör yapısını incelemelidir. 
4.  İlgili mevcut dosyaları kontrol etmelidir. 
5.  Gereksiz dosya silmemelidir. 
6.  Görev dışında değişiklik yapmamalıdır. 
7.  Var olan çalışan özelliği bozmamalıdır. 
8.  İşlem sonunda değiştirilen dosyaları listelemelidir. 
9.  Hata veya eksik bilgi varsa varsayım yapmak yerine belirtmelidir. 
10.  Kodun çalışıp çalışmadığını kontrol etmelidir. 

---

# 23. Temel Mimari İlkesi

Projenin temel prensibi aşağıdaki gibidir:

```

```

```
Configuration
     ↓
Permissions
     ↓
Routes
     ↓
Layouts
     ↓
Pages
     ↓
Components
     ↓
Services
     ↓
Backend API
     ↓
Database
```

Arayüz, yetkilendirme, yönlendirme ve veri erişimi birbirinden ayrı tutulmalıdır.



