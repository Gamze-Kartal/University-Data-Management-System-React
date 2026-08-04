export const BOLGE_DATA = [
  { id: 'marmara', name: 'Marmara', value: 4720, color: '#689ec8' },
  { id: 'ege', name: 'Ege', value: 2080, color: '#61b6bf' },
  { id: 'akdeniz', name: 'Akdeniz', value: 1860, color: '#77b980' },
  { id: 'icanadolu', name: 'İç Anadolu', value: 3020, color: '#d0bf75' },
  { id: 'karadeniz', name: 'Karadeniz', value: 1764, color: '#ccab83' },
  { id: 'dogu', name: 'Doğu Anadolu', value: 2010, color: '#cd8ba2' },
  { id: 'guneydogu', name: 'Güneydoğu Anadolu', value: 1388, color: '#9f8fcc' },
];

export const BOLGE_BY_PLATE = {
  '01': 'akdeniz', '02': 'guneydogu', '03': 'ege', '04': 'dogu', '05': 'karadeniz',
  '06': 'icanadolu', '07': 'akdeniz', '08': 'karadeniz', '09': 'ege', '10': 'marmara',
  '11': 'marmara', '12': 'dogu', '13': 'dogu', '14': 'karadeniz', '15': 'akdeniz',
  '16': 'marmara', '17': 'marmara', '18': 'icanadolu', '19': 'karadeniz', '20': 'ege',
  '21': 'guneydogu', '22': 'marmara', '23': 'dogu', '24': 'dogu', '25': 'dogu',
  '26': 'icanadolu', '27': 'guneydogu', '28': 'karadeniz', '29': 'karadeniz',
  '30': 'dogu', '31': 'akdeniz', '32': 'akdeniz', '33': 'akdeniz', '34': 'marmara',
  '35': 'ege', '36': 'dogu', '37': 'karadeniz', '38': 'icanadolu', '39': 'marmara',
  '40': 'icanadolu', '41': 'marmara', '42': 'icanadolu', '43': 'ege', '44': 'dogu',
  '45': 'ege', '46': 'akdeniz', '47': 'guneydogu', '48': 'ege', '49': 'dogu',
  '50': 'icanadolu', '51': 'icanadolu', '52': 'karadeniz', '53': 'Rize',
  '54': 'marmara', '55': 'karadeniz', '56': 'guneydogu', '57': 'karadeniz',
  '58': 'icanadolu', '59': 'marmara', '60': 'karadeniz', '61': 'karadeniz',
  '62': 'dogu', '63': 'guneydogu', '64': 'ege', '65': 'dogu', '66': 'icanadolu',
  '67': 'karadeniz', '68': 'icanadolu', '69': 'karadeniz', '70': 'icanadolu',
  '71': 'icanadolu', '72': 'guneydogu', '73': 'guneydogu', '74': 'karadeniz',
  '75': 'dogu', '76': 'dogu', '77': 'marmara', '78': 'karadeniz', '79': 'guneydogu',
  '80': 'akdeniz', '81': 'karadeniz',
};

const IL_DATA_BASE = {
  '34': { count: 1240, tier: 5 }, '06': { count: 1180, tier: 5 }, '35': { count: 1050, tier: 5 },
  '16': { count: 680, tier: 4 }, '41': { count: 620, tier: 4 }, '07': { count: 580, tier: 4 },
  '01': { count: 540, tier: 4 }, '42': { count: 420, tier: 3 }, '27': { count: 380, tier: 3 },
  '26': { count: 360, tier: 3 }, '38': { count: 340, tier: 3 }, '33': { count: 320, tier: 3 },
  '55': { count: 290, tier: 3 }, '21': { count: 210, tier: 2 }, '54': { count: 200, tier: 2 },
  '61': { count: 185, tier: 2 }, '45': { count: 175, tier: 2 }, '20': { count: 160, tier: 2 },
  '65': { count: 145, tier: 2 }, '31': { count: 140, tier: 2 }, '44': { count: 120, tier: 2 },
  '48': { count: 110, tier: 2 }, '03': { count: 95, tier: 1 }, '25': { count: 88, tier: 1 },
  '43': { count: 80, tier: 1 }, '46': { count: 75, tier: 1 }, '10': { count: 72, tier: 1 },
  '59': { count: 68, tier: 1 }, '09': { count: 65, tier: 1 }, '67': { count: 60, tier: 1 },
};

const DEFAULT_COUNTS = [
  42, 38, 55, 48, 33, 41, 52, 36, 44, 39, 47, 35, 51, 40, 37, 43, 46, 34, 49, 32,
  45, 38, 41, 36, 44, 39, 42, 37, 48, 35, 40, 43, 38, 41, 36, 45, 39, 42, 37, 44,
  38, 41, 35, 46, 40, 43, 37, 42, 39, 44, 36, 41, 38, 45, 40, 43, 37, 42, 39, 44,
  38, 41, 36, 45, 40, 43, 37, 42, 39, 44, 38, 41, 36, 45, 40, 43, 37, 42, 39, 44,
  38, 41, 36,
];

export const IL_DATA = { ...IL_DATA_BASE };
let di = 0;
for (let p = 1; p <= 81; p += 1) {
  const key = p < 10 ? `0${p}` : String(p);
  if (!IL_DATA[key]) {
    const c = DEFAULT_COUNTS[di % DEFAULT_COUNTS.length];
    di += 1;
    const t = c >= 100 ? 2 : 1;
    IL_DATA[key] = { count: c, tier: t };
  }
}

export const TIER_COLORS = {
  5: '#06246a',
  4: '#1D4ED8',
  3: '#3B82F6',
  2: '#60A5FA',
  1: '#BFDBFE',
};

export const TIER_DEFAULT = '#e2e8f0';

export const IL_NAMES = {
  '01': 'Adana', '02': 'Adıyaman', '03': 'Afyonkarahisar', '04': 'Ağrı', '05': 'Amasya',
  '06': 'Ankara', '07': 'Antalya', '08': 'Artvin', '09': 'Aydın', '10': 'Balıkesir',
  '11': 'Bilecik', '12': 'Bingöl', '13': 'Bitlis', '14': 'Bolu', '15': 'Burdur',
  '16': 'Bursa', '17': 'Çanakkale', '18': 'Çankırı', '19': 'Çorum', '20': 'Denizli',
  '21': 'Diyarbakır', '22': 'Edirne', '23': 'Elazığ', '24': 'Erzincan', '25': 'Erzurum',
  '26': 'Eskişehir', '27': 'Gaziantep', '28': 'Giresun', '29': 'Gümüşhane', '30': 'Hakkari',
  '31': 'Hatay', '32': 'Isparta', '33': 'Mersin', '34': 'İstanbul', '35': 'İzmir',
  '36': 'Kars', '37': 'Kastamonu', '38': 'Kayseri', '39': 'Kırklareli', '40': 'Kırşehir',
  '41': 'Kocaeli', '42': 'Konya', '43': 'Kütahya', '44': 'Malatya', '45': 'Manisa',
  '46': 'Kahramanmaraş', '47': 'Mardin', '48': 'Muğla', '49': 'Muş', '50': 'Nevşehir',
  '51': 'Niğde', '52': 'Ordu', '53': 'Rize', '54': 'Sakarya', '55': 'Samsun',
  '56': 'Siirt', '57': 'Sinop', '58': 'Sivas', '59': 'Tekirdağ', '60': 'Tokat',
  '61': 'Trabzon', '62': 'Tunceli', '63': 'Şanlıurfa', '64': 'Uşak', '65': 'Van',
  '66': 'Yozgat', '67': 'Zonguldak', '68': 'Aksaray', '69': 'Bayburt', '70': 'Karaman',
  '71': 'Kırıkkale', '72': 'Batman', '73': 'Şırnak', '74': 'Bartın', '75': 'Ardahan',
  '76': 'Iğdır', '77': 'Yalova', '78': 'Karabük', '79': 'Kilis', '80': 'Osmaniye', '81': 'Düzce',
};

export const IL_TOTAL = Object.values(IL_DATA).reduce((s, item) => s + item.count, 0);
export const BOLGE_TOTAL = BOLGE_DATA.reduce((s, b) => s + b.value, 0);

export const MAP_TIER_FILTERS = [
  { tier: 'all', label: "Tüm illeri göster", pin: 'pin-all' },
  { tier: '5', label: "1000'den çok öğrenci gönderen iller", pin: 'pin-5' },
  { tier: '4', label: '500–1000 arası öğrenci gönderen iller', pin: 'pin-4' },
  { tier: '3', label: '250–500 arası öğrenci gönderen iller', pin: 'pin-3' },
  { tier: '2', label: '100–250 arası öğrenci gönderen iller', pin: 'pin-2' },
  { tier: '1', label: "100'den az öğrenci gönderen iller", pin: 'pin-1' },
];
