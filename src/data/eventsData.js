/**
 * Etkinlik verileri — kaynak: etkinlik.js
 */

export const AYLAR_KISA = [
  'Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara',
];

export const TUR_COLORS = {
  Konferans: '#6366f1',
  Seminer: '#06b6d4',
  'Kültür & Sanat': '#f59e0b',
  Spor: '#10b981',
  Sosyal: '#ec4899',
  Akademik: '#8b5cf6',
};

export const eventsByYear = {
  2024: [
    { ad: 'Açılış Konferansı', tur: 'Konferans', yer: 'Albert Long Hall', tarih: '2024-02-12', katilimci: 420 },
    { ad: 'Kariyer Semineri', tur: 'Seminer', yer: 'İbrahim Bodur Oditoryumu', tarih: '2024-03-05', katilimci: 280 },
    { ad: 'Bahar Şenliği', tur: 'Sosyal', yer: 'Güney Kampüs', tarih: '2024-05-18', katilimci: 3200 },
    { ad: 'Tiyatro Gecesi', tur: 'Kültür & Sanat', yer: 'Garanti Kültür Merkezi', tarih: '2024-04-22', katilimci: 350 },
    { ad: 'Futbol Turnuvası', tur: 'Spor', yer: 'Spor Salonu', tarih: '2024-06-08', katilimci: 640 },
    { ad: 'Araştırma Günleri', tur: 'Akademik', yer: 'Kuzey Kampüs', tarih: '2024-10-14', katilimci: 510 },
    { ad: 'Mezun Buluşması', tur: 'Sosyal', yer: 'Güney Kampüs', tarih: '2024-11-02', katilimci: 890 },
    { ad: 'Uluslararası Panel', tur: 'Konferans', yer: 'İbrahim Bodur Oditoryumu', tarih: '2024-12-09', katilimci: 380 },
    { ad: 'Müzik Dinletisi', tur: 'Kültür & Sanat', yer: 'Albert Long Hall', tarih: '2024-09-20', katilimci: 470 },
    { ad: 'Yaz Okulu Semineri', tur: 'Seminer', yer: 'Kuzey Kampüs', tarih: '2024-07-15', katilimci: 190 },
  ],
  2025: [
    { ad: 'Yeni Yıl Konferansı', tur: 'Konferans', yer: 'Albert Long Hall', tarih: '2025-01-20', katilimci: 450 },
    { ad: 'Girişimcilik Semineri', tur: 'Seminer', yer: 'İbrahim Bodur Oditoryumu', tarih: '2025-02-14', katilimci: 310 },
    { ad: 'Kampüs Koşusu', tur: 'Spor', yer: 'Güney Kampüs', tarih: '2025-03-22', katilimci: 720 },
    { ad: 'Bahar Konseri', tur: 'Kültür & Sanat', yer: 'Garanti Kültür Merkezi', tarih: '2025-04-11', katilimci: 560 },
    { ad: 'Akademik Çalıştay', tur: 'Akademik', yer: 'Kuzey Kampüs', tarih: '2025-05-06', katilimci: 240 },
    { ad: 'Bahar Şenliği', tur: 'Sosyal', yer: 'Güney Kampüs', tarih: '2025-05-24', katilimci: 3500 },
    { ad: 'Voleybol Kupası', tur: 'Spor', yer: 'Spor Salonu', tarih: '2025-06-12', katilimci: 480 },
    { ad: 'Yaz Seminerleri', tur: 'Seminer', yer: 'Albert Long Hall', tarih: '2025-07-08', katilimci: 210 },
    { ad: 'Sinema Gecesi', tur: 'Kültür & Sanat', yer: 'Garanti Kültür Merkezi', tarih: '2025-09-19', katilimci: 390 },
    { ad: 'Uluslararası Sempozyum', tur: 'Konferans', yer: 'İbrahim Bodur Oditoryumu', tarih: '2025-10-07', katilimci: 620 },
    { ad: 'Kariyer Fuarı', tur: 'Sosyal', yer: 'Kuzey Kampüs', tarih: '2025-11-14', katilimci: 1100 },
    { ad: 'Yıl Sonu Paneli', tur: 'Akademik', yer: 'Albert Long Hall', tarih: '2025-12-16', katilimci: 340 },
    { ad: 'Fotoğraf Sergisi', tur: 'Kültür & Sanat', yer: 'Garanti Kültür Merkezi', tarih: '2025-03-08', katilimci: 275 },
    { ad: 'Teknoloji Günü', tur: 'Konferans', yer: 'Kuzey Kampüs', tarih: '2025-04-28', katilimci: 530 },
  ],
  2026: [
    { ad: 'Açılış Konferansı', tur: 'Konferans', yer: 'Albert Long Hall', tarih: '2026-01-15', katilimci: 480 },
    { ad: 'Kariyer Semineri', tur: 'Seminer', yer: 'İbrahim Bodur Oditoryumu', tarih: '2026-02-10', katilimci: 295 },
    { ad: 'Kampüs Basketbolu', tur: 'Spor', yer: 'Spor Salonu', tarih: '2026-03-05', katilimci: 410 },
    { ad: 'Bahar Sergisi', tur: 'Kültür & Sanat', yer: 'Garanti Kültür Merkezi', tarih: '2026-04-02', katilimci: 330 },
    { ad: 'Araştırma Forumu', tur: 'Akademik', yer: 'Kuzey Kampüs', tarih: '2026-05-12', katilimci: 260 },
    { ad: 'Bahar Şenliği', tur: 'Sosyal', yer: 'Güney Kampüs', tarih: '2026-05-23', katilimci: 2800 },
  ],
};

export const EVENT_YEARS = [2026, 2025, 2024];

export function countBy(arr, key) {
  const map = {};
  arr.forEach((e) => {
    map[e[key]] = (map[e[key]] || 0) + 1;
  });
  return map;
}

export function getEvents(year) {
  return eventsByYear[year] || [];
}

export function formatDate(iso) {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}

export function getEventKpis(events) {
  const turler = Object.keys(countBy(events, 'tur'));
  const yerler = Object.keys(countBy(events, 'yer'));
  const katilimci = events.reduce((s, e) => s + e.katilimci, 0);

  return {
    toplam: events.length,
    turSayisi: turler.length,
    yerSayisi: yerler.length,
    katilimci,
  };
}

export function getEventTypeCards(events) {
  const byTur = countBy(events, 'tur');
  const total = events.length || 1;

  return Object.entries(byTur)
    .sort((a, b) => b[1] - a[1])
    .map(([tur, n]) => {
      const color = TUR_COLORS[tur] || '#6366f1';
      const pct = Math.round((n / total) * 100);
      return { tur, n, color, pct };
    });
}

export function getMonthlyCounts(events) {
  const counts = new Array(12).fill(0);
  events.forEach((e) => {
    const m = Number(e.tarih.split('-')[1]) - 1;
    if (m >= 0 && m < 12) counts[m] += 1;
  });
  return counts;
}

export function filterEvents(events, filterTur, filterYer) {
  return events.filter((e) => {
    if (filterTur && e.tur !== filterTur) return false;
    if (filterYer && e.yer !== filterYer) return false;
    return true;
  });
}

export function getFilterOptions(events) {
  const turler = Object.keys(countBy(events, 'tur')).sort();
  const yerler = Object.keys(countBy(events, 'yer')).sort();
  return { turler, yerler };
}
