/**
 * Otopark verileri — kaynak: otopark.js
 */

export const MONTHS = [
  'Oca',
  'Şub',
  'Mar',
  'Nis',
  'May',
  'Haz',
  'Tem',
  'Ağu',
  'Eyl',
  'Eki',
  'Kas',
  'Ara',
];

export const parkingLots = [
  {
    ad: 'Güney Kampüs Otoparkı',
    kapasite: 420,
    giris: 1180,
    cikis: 1095,
    ucretsiz: 310,
    gelir: 48600,
    dolu: 368,
  },
  {
    ad: 'Kuzey Kampüs Otoparkı',
    kapasite: 280,
    giris: 740,
    cikis: 702,
    ucretsiz: 185,
    gelir: 31200,
    dolu: 241,
  },
  {
    ad: 'Uçaksavar Otoparkı',
    kapasite: 350,
    giris: 920,
    cikis: 875,
    ucretsiz: 240,
    gelir: 37800,
    dolu: 298,
  },
  {
    ad: 'Hisar Kampüs Otoparkı',
    kapasite: 160,
    giris: 410,
    cikis: 388,
    ucretsiz: 95,
    gelir: 16800,
    dolu: 132,
  },
  {
    ad: 'Misafir Otoparkı',
    kapasite: 80,
    giris: 265,
    cikis: 248,
    ucretsiz: 42,
    gelir: 21400,
    dolu: 61,
  },
  {
    ad: 'Personel Otoparkı',
    kapasite: 200,
    giris: 490,
    cikis: 465,
    ucretsiz: 420,
    gelir: 5400,
    dolu: 178,
  },
];

export const monthlyGiris = [
  28400, 26100, 31200, 29800, 27500, 18900, 14200, 15800, 33600, 35200, 34100,
  31800,
];

export const monthlyCikis = [
  27900, 25800, 30600, 29200, 27100, 18500, 13900, 15400, 32900, 34600, 33500,
  31200,
];

export const TYPE_CARD_CONFIG = [
  {
    key: 'ucretli',
    label: 'Ücretli Giriş',
    sub: 'Ücret tahsil edilen',
    color: '#10b981',
    icon: 'fa-credit-card',
  },
  {
    key: 'ucretsiz',
    label: 'Ücretsiz Geçiş',
    sub: 'Personel / abone',
    color: '#06b6d4',
    icon: 'fa-ticket',
  },
  {
    key: 'dolu',
    label: 'Şu An Dolu',
    sub: 'Aktif araç',
    color: '#6366f1',
    icon: 'fa-car',
  },
  {
    key: 'kapasite',
    label: 'Toplam Kapasite',
    sub: 'Tüm otoparklar',
    color: '#f59e0b',
    icon: 'fa-warehouse',
  },
];

export function fmt(n) {
  return Number(n).toLocaleString('tr-TR');
}

export function fmtCurrency(n) {
  return `${fmt(n)} ₺`;
}

export function getOccupancyPct(lot) {
  return Math.round((lot.dolu / lot.kapasite) * 100);
}

export function getOccupancyBarClass(pct) {
  if (pct >= 90) return 'bar-danger';
  if (pct >= 70) return 'bar-warning';
  return 'bar-ok';
}

export function getParkingKpis() {
  const todayGiris = parkingLots.reduce((s, o) => s + o.giris, 0);
  const todayCikis = parkingLots.reduce((s, o) => s + o.cikis, 0);
  const todayGelir = parkingLots.reduce((s, o) => s + o.gelir, 0);
  const todayUcretsiz = parkingLots.reduce((s, o) => s + o.ucretsiz, 0);
  const todayUcretli = todayGiris - todayUcretsiz;
  const totalDolu = parkingLots.reduce((s, o) => s + o.dolu, 0);
  const totalKapasite = parkingLots.reduce((s, o) => s + o.kapasite, 0);

  return {
    todayGiris,
    todayCikis,
    todayGelir,
    todayUcretsiz,
    todayUcretli,
    totalDolu,
    totalKapasite,
  };
}

export function getTypeCardValues(kpis) {
  return {
    ucretli: kpis.todayUcretli,
    ucretsiz: kpis.todayUcretsiz,
    dolu: kpis.totalDolu,
    kapasite: kpis.totalKapasite,
  };
}
