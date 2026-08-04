```markdown
```markdown
# 1. Tasarım Sistemi ve Renk Paleti

Bu proje, **Argon Dashboard PRO React** ve **Soft UI** esintileriyle özelleştirilmiş, Boğaziçi Üniversitesi Yönetim Bilgi Sistemi (**BUMIS**) için tasarlanmış bir arayüz altyapısına sahiptir. Tasarım sistemi gücünü Sass değişkenleri (`_variables.scss`), `bumis.css` ve bileşen seviyesindeki yerel stil tanımlarından alır.

### Tema Renkleri
Projenin ana tema renkleri ve hex kodları aşağıdaki gibidir (`_variables.scss` ve `Sidebar.js` kaynaklı):

*   **Primary (Ana Renk):** `#5e72e4` (Argon Mavi)
*   **Secondary (İkincil Renk):** `#f7fafc`
*   **Success (Başarı):** `#2dce89`
*   **Info (Bilgi/Detay):** `#11cdef` (Açık Mavi/Turkuaz)
*   **Warning (Uyarı):** `#fb6340` (Turuncu)
*   **Danger (Tehlike/Hata):** `#f5365c` (Kırmızı)
*   **Default (Varsayılan Koyu):** `#172b4d` (Lacivert)
*   **Dark (Koyu):** `#212529`
*   **Darker (Daha Koyu):** `#060708` (Darken %15)
*   **White (Beyaz):** `#ffffff`
*   **Neutral (Nötr):** `#ffffff`

### Sidebar (Sidenav) Özel Renkleri (`Sidebar.js`)
Sidebar alanı, projenin geri kalanından bağımsız, kendine has koyu bir temaya sahiptir:
*   **Arka Plan (C.bg):** `#0f1b35`
*   **Aktif Öğe Arka Planı (C.active):** `#1a2e55`
*   **Grup Başlığı Metni (C.group):** `#7a8db3`
*   **Normal Metin (C.text):** `#c8d6f0`
*   **Öne Çıkan / Kenarlık Aksanı (C.accent):** `#3d6af0`
*   **Kenarlık (C.border):** `#1e2e4a`
*   **Hover Arka Planı (C.hover):** `#162444`

### Griler (Gray Scale)
*   `$gray-100`: `#f6f9fc` (Sayfa genel arka planı ve pasif tablo başlıkları için kullanılır)
*   `$gray-200`: `#e9ecef` (İnce kenarlıklar ve pasif butonlar için kullanılır)
*   `$gray-300`: `#dee2e6`
*   `$gray-400`: `#ced4da`
*   `$gray-500`: `#adb5bd`
*   `$gray-600`: `#8898aa` (Footer metinleri ve pasif açıklamalar için kullanılır)
*   `$gray-700`: `#525f7f` (Genel gövde/paragraf metin rengi)
*   `$gray-800`: `#32325d` (Başlıklar ve vurgulu metinler)
*   `$gray-900`: `#212529`

### Arka Plan Renkleri ve Gradyanlar
*   **Genel Gövde Arka Planı ($body-bg):** `#f8f9fe`
*   **Gradient Değerleri (Custom scss ve Argon Utilities kaynaklı):**
    *   `bg-gradient-default`: `#172b4d` tabanlı koyu lacivert gradyan.
    *   `bg-gradient-danger`: `#f5365c` tabanlı kırmızı gradyan.

### Gölge (Shadow) Değerleri
*   **Küçük Gölgeler ($box-shadow-sm):** `0 0 .5rem rgba(136, 152, 170, .075)`
*   **Varsayılan Kart Gölgeleri ($box-shadow):** `0 0 2rem 0 rgba(136, 152, 170, .15)`
*   **Büyük Gölgeler ($box-shadow-lg):** `0 0 3rem rgba(136, 152, 170, .175)`
*   **Sidenav Gölgesi ($navbar-vertical-box-shadow):** `0 0 2rem 0 rgba(136, 152, 170, .15)`
*   **AdminNavbar Üst Gölgesi:** `0 1px 6px rgba(17, 24, 39, 0.06)`

### Kenarlık Yarıçapı (Border Radius) Değerleri
*   `$border-radius` (Varsayılan): `.375rem` (6px)
*   `$border-radius-xl`: `.5rem` (8px)
*   `$border-radius-lg`: `.4375rem` (7px)
*   `$border-radius-sm`: `.25rem` (4px)

### Spacing / Padding Standartları
*   `$spacer` (Temel Boşluk): `1rem` (16px)
*   Spacers haritası yardımıyla padding ve margin değerleri `-10rem` ile `10rem` arasında değişen adımlarla kontrol edilir.
*   **Kart İç Boşlukları ($card-spacer-x, $card-spacer-y):** Yatayda `1.5rem` (24px), dikeyde `1.25rem` (20px).
*   **Tablo Hücre Boşlukları ($table-cell-padding):** `1rem` (16px).

---

# 2. Tipografi

Projenin tipografi kuralları sade, okunaklı ve modern sans-serif fontlar üzerine kurulmuştur.

### Font Aileleri
*   **Yazı Tipi (Sans-Serif):** `"Helvetica"`, `"Arial"`, `sans-serif` (varsayılan sistem fontları).
*   **İkon Yazı Tipi:** `NucleoIcons`, `FontAwesome` (FontAwesome projedeki `fa-solid` vb. sınıfları için ana ikon sağlayıcıdır).

### Font Weight (Yazı Kalınlıkları)
*   **Light:** `300`
*   **Normal:** `400`
*   **Bold (Kalın):** `600`
*   **Extra Bold (Çok Kalın):** `700`

### Başlık Boyutları (Headings) ve Font Weight Değerleri
Tüm başlıklar varsayılan olarak kalın (`$font-weight-bold` - 600) özelliğe sahiptir ve renk olarak `$gray-800` (`#32325d`) kullanır.
*   **h1:** `1.625rem` (26px)
*   **h2:** `1.25rem` (20px)
*   **h3:** `1.0625rem` (17px)
*   **h4:** `0.9375rem` (15px)
*   **h5:** `0.8125rem` (13px)
*   **h6:** `0.625rem` (10px)

### Body Metin Boyutları
*   **Varsayılan Body Font Size ($font-size-base):** `1rem` (16px) (Gövde metin rengi: `$gray-700` - `#525f7f`).
*   **Large (lg):** `1.25rem` (20px)
*   **Small (sm):** `0.875rem` (14px)
*   **Extra Small (xs):** `0.75rem` (12px)
*   **Paragraf Satır Yüksekliği ($paragraph-line-height):** `1.7` (Font-weight: 300).

*Not: Projede doğrudan bir `<SoftTypography>` bileşeni bulunmamaktadır. Onun yerine standart Bootstrap / Reactstrap tipografi sınıfları (`text-muted`, `text-white`, `font-weight-600`, `h3`, `h5`, `lh-160`) ve özel CSS kuralları uygulanmaktadır.*

---

# 3. Bileşen Kullanım Kılavuzu

Proje genelinde UI bileşen kütüphanesi olarak **Reactstrap** (`reactstrap`) kullanılmaktadır. Soft UI tasarımı, bu standart bileşenlere Bootstrap sınıfları ve projenin custom SCSS katmanı aracılığıyla giydirilmiştir.

### Button Bileşeni (`reactstrap` - `<Button>`)
*   **Variant (contained / outlined / neutral):**
    *   `color="primary"`, `color="info"`, `color="danger"`, `color="warning"`, `color="success"` (Contained tasarım için).
    *   `outline` prop'u ile border'lı pasif tasarım elde edilir.
    *   `className="btn-neutral"` ile beyaz/nötr arka planlı Soft UI tasarımı uygulanır.
    *   `className="btn-icon"` veya `className="btn-icon-only"` ikonlu butonlar için zorunludur.
*   **Size (Boyut):** `size="sm"` (küçük butonlar için), standart boyut (orta butonlar için).
*   **Kullanım Örnekleri:**
    ```jsx
    // Standart primary buton
    <Button color="primary" size="sm" type="button">
      Kaydet
    </Button>

    // İkonlu nötr dışa aktarma butonu
    <Button className="btn-neutral btn-round btn-icon" color="default" size="sm" onClick={e => e.preventDefault()}>
      <span className="btn-inner--icon mr-1">
        <i className="fas fa-user-edit" />
      </span>
      <span className="btn-inner--text">Dışa Aktar</span>
    </Button>
    ```

### Box / Wrapper Sınıfları (SoftBox Karşılığı)
Projede özel bir `<SoftBox>` bileşeni yerine standart HTML öğeleri ve Bootstrap flex/spacing yardımcı sınıfları kullanılır:
*   **Layout & Flexbox:** `d-flex`, `align-items-center`, `justify-content-between`, `flex-column`, `gap-3` (stilde veya sınıfta).
*   **Margin & Padding:** `mb-3`, `mt--6` (eksi margin), `py-4`, `px-0`.
*   **Kullanım Örneği (AdminNavbar):**
    ```jsx
    <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
      <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)" }} />
      <div>Metin İçeriği</div>
    </div>
    ```

### Input Bileşeni (`reactstrap` - `<Input>` / `<InputGroup>`)
*   Sıradan form girdileri `<FormGroup>` içerisine alınır.
*   Fokus efekti için `onFocus` ve `onBlur` durumları takip edilip input grubuna `focused` sınıfı eklenir.
*   **Kullanım Örneği:**
    ```jsx
    <FormGroup className={focused ? "focused" : ""}>
      <InputGroup className="input-group-merge input-group-alternative">
        <InputGroupAddon addonType="prepend">
          <InputGroupText>
            <i className="ni ni-lock-circle-open" />
          </InputGroupText>
        </InputGroupAddon>
        <Input
          placeholder="Şifre"
          type="password"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      </InputGroup>
    </FormGroup>
    ```

### Badge Bileşeni (`reactstrap` - `<Badge>`)
*   Durum göstergeleri ve küçük etiketler için kullanılır.
*   `className="badge-dot mr-4"` ile renkli yuvarlak nokta içeren tablo içi durum göstergeleri oluşturulur.
*   **Kullanım Örnekleri:**
    ```jsx
    // Tablo içi bekliyor noktası
    <Badge color="" className="badge-dot mr-4">
      <i className="bg-warning" />
      <span className="status">Bekliyor</span>
    </Badge>

    // Büyük yeşil aktif etiketi
    <Badge className="badge-lg" color="success">
      Aktif
    </Badge>
    ```

### Custom Pagination (Sayfalama - `Pagination.jsx`)
Gelişmiş veri listeleme tablolarında sayfalama kontrolü için projeye özgü optimize edilmiş `<Pagination>` bileşeni kullanılır.
*   **Prop'lar:** `page`, `totalPages`, `totalItems`, `pageSize`, `onPageChange`.
*   **Kullanım Örneği:**
    ```jsx
    <Pagination
      page={currentPage}
      totalPages={totalPages}
      totalItems={totalCount}
      pageSize={10}
      onPageChange={(newPage) => setCurrentPage(newPage)}
    />
    ```

---

# 4. Sayfa Layout Yapısı

Tüm `/admin` altındaki sayfalar standart bir grid yapısı ve iskelet hiyerarşisi izlemek zorundadır.

### Genel Sayfa İskelet Yapısı
1.  **Sidebar (Sidenav):** Ekranın solunda sabittir (`fixed`, width: `260px`, z-index: `1200`).
2.  **Navbar (Üst Yönetim Paneli):** Ekranın üstünde sabittir (`fixed`, left: `260px`, right: `0`, height: `60px`, z-index: `1100`).
3.  **İçerik Alanı:** Navbar'ın altında başlar, `left: 260px` boşluğuna sahiptir.
4.  **Header:** Sayfa başlığı ve breadcrumb içeren üst başlık bileşeni (Örn: `<SimpleHeader name="Sayfa Adı" parentName="Üst Menü" />` veya `<CardsHeader />`).

### Grid Sistemi ve İçerik Yerleşimi
*   İçerik alanı bir Reactstrap `<Container className="mt--6" fluid>` ile sarılır. Negatif üst marjin (`mt--6`) header bileşeninin üzerine kartların hafifçe taşmasını sağlayarak Soft UI derinlik hissini yaratır.
*   Izgara düzeni için standart Reactstrap `<Row>` ve `<Col>` bileşenleri kullanılır.
*   Kart yapısı `<Card className="shadow">` ile kurulur. Kartların `border-0` veya `border` durumları tasarıma göre düzenlenir.

```jsx
import React from "react";
import { Container, Row, Col, Card, CardHeader, CardBody } from "reactstrap";
import SimpleHeader from "components/Headers/SimpleHeader.js";
```



export default function StandartSayfaLayout() {
  return (
    <>
      {/* 1. Üst Başlık ve Konumlandırma */}
      

```
  {/* 2. Negatif Marjinli İçerik Alanı */}
  <Container className="mt--6" fluid>
    <Row>
      <Col xl="12">
        <Card className="shadow">
          <CardHeader className="border-0">
            <h3 className="mb-0">Aktif Kullanıcılar</h3>
          </CardHeader>
          <CardBody>
            {/* Bileşenler ve Tablolar buraya eklenir */}
          </CardBody>
        </Card>
      </Col>
    </Row>
  </Container>
</>
```

  );
}

```

---

# 5. Sayfa ve Route Yapısı

Projedeki tüm sayfa ve yönlendirme tanımları tek bir merkezden (`src/routes.js`) yönetilir. Bu dosya, sidebar menüsünün hiyerarşik yapısını dinamik olarak oluşturur.

### Route Nesnesi Şablonu
Bir route nesnesi aşağıdaki özelliklere sahip olabilir:
*   `path`: Sayfanın URL yolu (Layout adresi ile birleştirilir).
*   `name`: Menüde ve başlıklarda görünecek Türkçe isim.
*   `icon`: FontAwesome sınıf adı (Örn: `fa-solid fa-users`).
*   `component`: Çalıştırılacak React bileşeni (JSX formatında).
*   `layout`: `/admin` veya `/auth`.
*   `invisible`: `true` ise menüde gizlenir fakat route olarak çalışmaya devam eder (Örn: `/giris`).
*   `collapse`: `true` ise alt menü barındıran bir gruptur. Alt öğeler `views` dizisinde tanımlanır.
*   `groupLabel`: Menüde üst başlık ayırıcı metni (Örn: "YÖNETİM", "AKADEMİK & İDARİ").
*   `badge`: Menü öğesinin sağında gösterilecek sayısal bildirim değeri.

### Route Grupları ve Hiyerarşisi
Mevcut aktif route hiyerarşisi şöyledir:

*   **GİRİŞ (Gizli):** `/giris` (`layout: "/auth"`, `SsoLogin` bileşeni)
*   **ANA EKRAN:** `/anasayfa` (`layout: "/admin"`, `AnaEkran` bileşeni)
*   **YÖNETİM GRUBU (GroupLabel: "YÖNETİM"):**
    *   **Sistem Yönetimi (Collapse):**
        *   `/sistem/yonetim` $\rightarrow$ Yönetim Sayfası
        *   `/sistem/tanimlamalar` $\rightarrow$ Tanımlamalar Sayfası
    *   **Kullanıcı Yönetimi:** `/kullanici-yonetimi` (Badge: 3)
*   **AKADEMİK & İDARİ (GroupLabel: "AKADEMİK & İDARİ"):**
    *   **Karar Takip Sistemi (Collapse):**
        *   **Senato (Collapse):**
            *   `/senato/uyeler` $\rightarrow$ Senato Üyeleri Sayfası
            *   `/senato/toplantılar` $\rightarrow$ Senato Toplantıları Sayfası
            *   `/senato/kararlar` $\rightarrow$ Senato Kararları Sayfası
        *   **Yönetim Kurulu (Collapse):**
            *   `/yk/uyeler` $\rightarrow$ Yönetim Kurulu Üyeleri Sayfası
            *   `/yk/toplantılar` $\rightarrow$ Yönetim Kurulu Toplantıları Sayfası
            *   `/yk/kararlar` $\rightarrow$ Kararlar Sayfası
        *   **Gündem Yönetimi (Collapse):**
            *   `/gundem/gelen-evrak` $\rightarrow$ Gelen Evrak Listesi Sayfası
            *   `/gundem/liste` $\rightarrow$ Gündem Listesi Sayfası
        *   **Üye Yönetimi (Collapse):**
            *   `/uye/havuz` $\rightarrow$ Üye Havuzu & İşlemler Sayfası
            *   `/uye/kurul-atama` $\rightarrow$ Kurul / Komisyon Atama Sayfası
    *   **SKS Hizmetleri:** `/sks` $\rightarrow$ SKS Hizmetleri Sayfası

---

# 6. Sayfalar ve İçerikleri

### 1. Giriş Sayfası (`Giris.js` / `SsoLogin.js`)
*   **Amacı:** Kullanıcıların sisteme giriş yapmasını sağlamak. Tek Noktadan Giriş (SSO) altyapısını kullanır.
*   **Kullanılan Bileşenler:** `<Card>`, `<Form>`, `<InputGroup>`, `<Button>`.
*   **Veri Depolama:** Giriş başarılı olduğunda `localStorage` alanına `busign` (Kullanıcı Adı) ve `roles` (Kullanıcı Rolleri) bilgileri yazılır.

### 2. Ana Ekran (`AnaEkran.jsx` / `Dashboard.js`)
*   **Amacı:** Sisteme giriş yapan kullanıcının rolüne göre genel istatistikleri, grafikleri ve aktif süreçleri gösteren özet panel.
*   **Kullanılan Bileşenler:** `Line` (Satış/Veri grafiği), `Bar` (Performans grafiği), `<Progress>`, `<Table>`.
*   **Grafik Altyapısı:** `chart.js` ve `react-chartjs-2` paketleri kullanılır, grafik ayarları `variables/charts.js` dosyasından okunur.

### 3. Kullanıcı Yönetimi (`KullaniciYonetimi.jsx`)
*   **Amacı:** Sistemdeki kullanıcıların listelenmesi, rollerinin güncellenmesi ve yeni kullanıcı tanımlanması.
*   **Veritabanı Tabloları:** `User`, `Role`, `UserRole` ilişkisel tabloları.
*   **CRUD İşlemleri:** Okuma (R) - Kullanıcı Listesi, Güncelleme (U) - Rol Atama/Engelleme, Silme (D) - Kullanıcı kaldırma.

### 4. Karar Takip Sistemi - Senato & Yönetim Kurulu Üyeleri (`SenatoUyeleri.jsx` / `YKUyeleri.jsx`)
*   **Amacı:** Senato ve Yönetim Kurulu üyelerini (akademik ve idari) listelemek ve kurul atama süreçlerini yönetmek.
*   **Kullanılan Ortak Tasarım Şablonları:** `KararlarGorunum.jsx`, `ToplantılarGorunum.jsx`, `UyelerGorunum.jsx`.
*   **Tablo Sütunları:** `Üye Adı Soyadı`, `Görevi / Unvanı`, `Temsil Ettiği Birim`, `Atanma Tarihi`, `Görev Bitiş Tarihi`, `Durum`.

---

# 7. Form Yapısı ve Validasyon

Projede formların tasarımı ve doğrulanması (validasyon) tutarlı bir kullanıcı deneyimi sunacak şekilde standartlaştırılmıştır (`Validation.js` referans alınmıştır).

### Görsel Form Düzeni
*   Formlar `<Form className="needs-validation" noValidate>` etiketiyle tanımlanır. Tarayıcı varsayılan doğrulama kutularını devre dışı bırakmak için `noValidate` eklenmesi zorunludur.
*   Girdiler yan yana yerleştirilecekse `<div className="form-row">` veya `<Row>` - `<Col>` ikilisi kullanılır.
*   Her alanın üzerinde mutlaka `<label className="form-control-label">` etiketi bulunmalıdır.

### Zorunlu Alan Gösterimi
Zorunlu alanların etiketlerinde kırmızı bir yıldız işareti yer alır veya formun kendisi JavaScript düzeyinde sıkı kontrole tabi tutulur:
```jsx
<label className="form-control-label" htmlFor="first_name">
  Adı <span className="text-danger">*</span>
</label>
```

### Validasyon Durum Gösterimi (Client-Side)

React state'leri üzerinden girdilerin durumları (`valid` veya `invalid`) dinamik olarak yönetilir:

- **Hata Durumu:** `<Input>` bileşenine `invalid={fieldState === "invalid"}` prop'u geçilir. Altına `<div className="invalid-feedback">Hata mesajı</div>` eklenir.
- **Başarılı Durumu:** `<Input>` bileşenine `valid={fieldState === "valid"}` prop'u geçilir. Altına `<div className="valid-feedback">Başarılı mesajı</div>` eklenir.

```jsx
<Col md="4" className="mb-3">
  <label className="form-control-label" htmlFor="firstName">Adı</label>
  <Input
    id="firstName"
    type="text"
    placeholder="Ad giriniz"
    valid={firstNameState === "valid"}
    invalid={firstNameState === "invalid"}
    onChange={(e) => {
      setFirstName(e.target.value);
      setFirstNameState(e.target.value === "" ? "invalid" : "valid");
    }}
  />
  <div className="invalid-feedback">Lütfen geçerli bir isim girin.</div>
  <div className="valid-feedback">Harika görünüyor!</div>
</Col>
```

### Submit Buton Konumu ve Stili

Form butonları her zaman form kartının sağ alt köşesinde veya formun en altında, kullanıcı akışını engellemeyecek şekilde hizalanmalıdır. Genellikle `color="primary"` olan ana işlem butonu sağda yer alır.

---

# 8. State Yönetimi

Uygulamanın genel durum (state) yönetimi lokal depolama, React yerel durumları (`useState`) ve performans optimizasyonu için `useMemo` kancalarından (hooks) oluşur.

### LocalStorage Yönetimi

Oturum bilgileri ve kullanıcı yetkileri tarayıcı hafızasında tutulur:

- `busign`: Oturum açan kullanıcının Boğaziçi kullanıcı adı formatı (Örn: `ahmet.yilmaz`).
- `roles`: Kullanıcının yetkilendirildiği roller (Örn: `LICENCE-ADMIN, PERSONNEL`).

### Sidebar Arama ve Filtreleme (`Sidebar.js`)

Sidebar üzerindeki menü arama motoru, `search` state'i değiştikçe `useMemo` kancası ile route listesini filtreler. Bu sayede gereksiz render'ların önüne geçilir:

```jsx
const filteredRoutes = useMemo(() => {
  const visible = routes.filter(r => !r.invisible);
  if (!search.trim()) return visible;

  const q = search.toLowerCase();
  return visible.reduce((acc, route) => {
    // Arama kriterine uyan collapsable menüleri ve alt elemanları filtrele
    // ...
    return acc;
  }, []);
}, [search]);
```

---

# 9. Auth Akışı

Sistem, Boğaziçi Üniversitesi Merkezi Kimlik Doğrulama Sistemi entegrasyonu ile çalışır.

### Giriş ve Rol Kontrol Akışı (`AdminNavbar.js`)

Kullanıcı başarılı bir şekilde giriş yaptıktan sonra, rollerine göre arayüzdeki yetki seviyeleri belirlenir. Sistem rollerinin Türkçe karşılıkları bir harita (`ROLE_MAP`) üzerinden çözümlenir:

```javascript
const ROLE_MAP = {
  "LICENCE-ADMIN": "Sistem Yöneticisi",
  "ADMIN":         "Sistem Yöneticisi",
  "INSTRUCTOR":    "Öğretim Üyesi",
  "STUDENT":       "Öğrenci",
  "PERSONNEL":     "Personel",
  "ASSISTANT":     "Asistan",
};
```

### Avatar Gösterimi ve İsim Formatlama

Navbar üzerinde kullanıcının adının baş harfleri otomatik oluşturulur (`getInitials`) ve kullanıcı adı düzgün bir formata dönüştürülür (`formatDisplayName`):

- `getInitials("mehmet.oz")` $\rightarrow$ `"MO"`
- `formatDisplayName("mehmet.oz")` $\rightarrow$ `"Mehmet Oz"`

### Çıkış Yapma İşlemi (Logout)

Kullanıcı güvenli çıkış butonuna bastığında tarayıcı hafızası tamamen temizlenir ve kullanıcı ana çıkış adresine yönlendirilir:

```javascript
function handleLogout() {
  localStorage.clear();
  window.location.href = "/logout";
}
```

---

# 10. Yeni Sayfa Eklerken Uyulması Gereken Kurallar

Projeye yeni bir arayüz veya işlev ekleneceği zaman aşağıdaki tasarım ve kodlama disiplinlerine **%100 uyulması** şarttır:

1. **Reactstrap ve Bootstrap Önceliği:** Harici bileşen kütüphaneleri (MUI, Ant Design vb.) projeye kesinlikle dahil edilmemelidir. Izgara sistemi için standart Reactstrap `<Row>` ve `<Col>` bileşenleri kullanılmalıdır.
2. **Renk Paletine Sadakat:** Renk tanımlarında rastgele hex kodları yazılmamalı, her zaman Sass değişkenleri (`$primary`, `$success`, `$gray-800` vb.) veya önceden tanımlanmış renk haritaları tercih edilmelidir.
3. **Layout Yapısını Bozmamak:** Yeni oluşturulan sayfa mutlaka `<SimpleHeader>` bileşeniyle başlamalı ve ardından negatif marjinli bir `<Container className="mt--6" fluid>` ile devam etmelidir.
4. **Form Standartları:** Yeni form eklenirken hata gösterimleri kesinlikle `.invalid-feedback` ve `invalid` propları üzerinden yönetilmelidir. Kullanıcıya yarım kalan veya hatalı form gönderimi yaptırılmamalıdır.
5. **İkonografi Tutarlılığı:** Menülerde ve butonlarda kullanılan ikonlar FontAwesome (`fa-solid fa-`*) veya Nucleo ikon ailesinden seçilmelidir.

---

# 11. Frontend Dosya Yapısı Konvansiyonları

Yeni bir özellik veya sayfa eklerken oluşturulması ve güncellenmesi gereken dosyalar tam yolları ve adlandırma kurallarıyla aşağıda belirtilmiştir.

### Dizin Kuralları

- **Sayfa Bileşenleri:** Yeni bir sayfa eklenirken ilgili modülün altına yerleştirilmelidir. Sayfalar `src/views/pages/` dizini altında saklanır.
  - *Örnek:* Karar Takip ile ilgili yeni bir sayfa `src/views/pages/KararTakip/[Isim]/[SayfaAdi].jsx` yoluna oluşturulur.
- **Yeniden Kullanılabilir Ortak Bileşenler:** Proje genelinde kullanılacak genel amaçlı bileşenler `src/components/` altına eklenir (Örn: `Pagination/Pagination.jsx`).

### Route Tanımlama Adımları

> ⚠️ **ÖNEMLİ KURAL:** Yeni bir sayfa eklendiğinde **MUTLAKA** iki adım uygulanmalıdır:
>
> 1. `src/views/pages/[modul-adi]/[sayfa-adi].jsx` (veya `.js`) component dosyası oluşturulmalıdır.
> 2. Bu bileşen `src/routes.js` dosyasına import edilip route listesindeki uygun kategori altına eklenmelidir.
>
> *Sadece* `routes.js` *güncellemek YETERSİZDİR, component dosyası olmadan sayfa çalışmaz.*

### Yeni Bir Sayfa İçin Minimum İskelet Kodu (`Template`)

Aşağıdaki kod yapısı, yeni bir sayfa oluştururken kullanılacak minimum standart şablondur. Bu şablon kopyalanarak geliştirme yapılmalıdır:

```jsx
import React, { useState } from "react";
// Reactstrap bileşenleri
import {
  Container,
  Row,
  Col,
  Card,
  CardHeader,
  CardBody,
  Button
} from "reactstrap";
```



// Ortak iskelet bileşenleri
import SimpleHeader from "components/Headers/SimpleHeader.js";

function YeniGelistirmeSayfasi() {
  const [loading, setLoading] = useState(false);

  return (
    <>
      {/* 1. Sayfa Başlığı ve Navigasyon Geçmişi */}
      

```
  {/* 2. Negatif Marjinli Standart İçerik Alanı */}
  <Container className="mt--6" fluid>
    <Row>
      <Col lg="12">
        <Card className="shadow border-0">
          <CardHeader className="bg-transparent border-0 d-flex justify-content-between align-items-center">
            <h3 className="mb-0 text-gray-800">Özellik Detayları</h3>
            <Button color="primary" size="sm" onClick={() => setLoading(!loading)}>
              <i className="fa-solid fa-arrows-rotate mr-1" />
              Yenile
            </Button>
          </CardHeader>
          <CardBody>
            <p className="text-sm text-muted">
              Bu alanda yeni geliştirilen BUMIS özelliğine ait tablolar, 
              grafikler ve form elemanları yer alacaktır.
            </p>
          </CardBody>
        </Card>
      </Col>
    </Row>
  </Container>
</>
```

  );
}

export default YeniGelistirmeSayfasi;

```

## Fiziksel Mekanlar Yönetimi

*   **Sayfa:** `src/views/pages/Yonetim/FizikselMekanlar.jsx` — kampüs, bina, salon/sınıf, toplantı odası ve kapalı tarih kayıtlarını tek ekranda sekmeli (tab) olarak yönetir.
*   **Route:** `/sistem/fiziksel-mekanlar`, "Sistem Yönetimi" collapse grubuna eklendi (`src/routes.js`, `FizikselMekanlar` bileşeni, ikon: `fa-solid fa-building-user`).
*   **Sekmeler:** Kampüs Yönetimi, Bina Yönetimi, Salon ve Sınıf, Toplantı Odası, Kapalı Tarih Yönetimi — her biri kendi ekle/düzenle modalı ve `window.confirm()` ile silme onayına sahip.
*   **Yeni bağımlılık — henüz kural kitabında yok:** `react-toastify` (`toast.success/warning/info`) bildirim için kullanıldı; bileşenin kendisi bunu `// varsayım` olarak işaretledi. Kalıcı standart olacaksa Bölüm 3'e eklenmeli.
*   **Yeni bileşen kullanımı:** Reactstrap `<CustomInput type="switch">` aktif/pasif durumu için ilk kez kullanıldı.


## Sistem Tanımlamaları

*   **Sayfa:** `src/views/pages/Yonetim/Tanimlamalar.jsx` — sistem parametrelerini, etkinlik alan türlerini, kullanım amaçlarını ve teknik altyapı envanterini tek ekranda sekmeli (tab) olarak yönetir.
*   **Route:** `/sistem/tanimlamalar`, "Sistem Yönetimi" collapse grubuna eklendi (`src/routes.js`, `Tanimlamalar` bileşeni).
*   **Sekmeler:**
    *   *Etkinlik Alan Türü:* Tür adı ve açıklama alanları içeren CRUD yapısı.
    *   *Kullanım Amacı:* Rezervasyon kullanım amaçlarının tanımlandığı CRUD yapısı.
    *   *Teknik Altyapı:* Altyapı adı ve tür numarası (kod) alanlarını barındıran CRUD yapısı.
*   **UI ve Bileşen Kararları:**
    *   Yatay tab yapısı için Reactstrap `<Nav pills>` (`nav-fill flex-column flex-md-row`) bileşeni kullanılmıştır.
    *   Teknik altyapı tür numaralarını/kodlarını vurgulamak için `<Badge color="info">` bileşeni tercih edilmiştir.
    *   Kullanıcı bildirimleri için `react-toastify` (`toast`), silme onayları için yerel `window.confirm()` entegrasyonu devam ettirilmiştir.


## Fiziksel Mekanlar - Sütun Güncellemesi

*   **Bileşen:** `src/views/pages/Yonetim/FizikselMekanlar.jsx`
*   **UI ve Düzen Kararı:** "Kapalı Tarih Yönetimi" sekmesindeki tabloda, verilerin daha net ve yapılandırılmış okunabilmesi için Kampüs ve Bina bilgileri tek bir hücrede birleştirilmek yerine iki bağımsız sütun olarak ayrıştırılmıştır.
*   **Veri Eşleşmesi:** Tablo satırlarında `kampusId` ve `binaId` değerleri, üst bileşen durumundaki `kampusler` ve `binalar` dizileriyle ilişkisel olarak eşleştirilerek (`getKampusAd`, `getBinaAd`) ayrı kolonlarda dinamik olarak gösterilir.
```


```

