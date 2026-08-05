/**
 * Gelir verileri — kaynak: gelir.js
 */

export const AYLAR_KISA = [
  'Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara',
];

export const CATEGORY_COLORS = {
  'Teşebbüs ve Mülkiyet': '#6366f1',
  'Bağış ve Yardımlar': '#f59e0b',
  'Diğer Gelirler': '#06b6d4',
};

export const INCOME_CATEGORIES = Object.keys(CATEGORY_COLORS);

export const yearlyData = {
  2024: {
    categories: {
      'Teşebbüs ve Mülkiyet': 48500000,
      'Bağış ve Yardımlar': 12800000,
      'Diğer Gelirler': 9200000,
    },
    items: [
      { ad: 'Kira gelirleri', kategori: 'Teşebbüs ve Mülkiyet', tutar: 18500000 },
      { ad: 'İşletme gelirleri', kategori: 'Teşebbüs ve Mülkiyet', tutar: 16200000 },
      { ad: 'Mülkiyet satış / kullanım', kategori: 'Teşebbüs ve Mülkiyet', tutar: 13800000 },
      { ad: 'Kurumsal bağışlar', kategori: 'Bağış ve Yardımlar', tutar: 7200000 },
      { ad: 'Bireysel bağışlar', kategori: 'Bağış ve Yardımlar', tutar: 3100000 },
      { ad: 'Proje yardımları', kategori: 'Bağış ve Yardımlar', tutar: 2500000 },
      { ad: 'Eğitim hizmet gelirleri', kategori: 'Diğer Gelirler', tutar: 4100000 },
      { ad: 'Sertifika / kurs gelirleri', kategori: 'Diğer Gelirler', tutar: 2800000 },
      { ad: 'Diğer çeşitli gelirler', kategori: 'Diğer Gelirler', tutar: 2300000 },
    ],
    monthly: [5200000, 4800000, 6100000, 5500000, 5900000, 6400000, 5100000, 4800000, 6200000, 5800000, 6500000, 7200000],
  },
  2025: {
    categories: {
      'Teşebbüs ve Mülkiyet': 52800000,
      'Bağış ve Yardımlar': 14500000,
      'Diğer Gelirler': 10100000,
    },
    items: [
      { ad: 'Kira gelirleri', kategori: 'Teşebbüs ve Mülkiyet', tutar: 20100000 },
      { ad: 'İşletme gelirleri', kategori: 'Teşebbüs ve Mülkiyet', tutar: 17800000 },
      { ad: 'Mülkiyet satış / kullanım', kategori: 'Teşebbüs ve Mülkiyet', tutar: 14900000 },
      { ad: 'Kurumsal bağışlar', kategori: 'Bağış ve Yardımlar', tutar: 8100000 },
      { ad: 'Bireysel bağışlar', kategori: 'Bağış ve Yardımlar', tutar: 3600000 },
      { ad: 'Proje yardımları', kategori: 'Bağış ve Yardımlar', tutar: 2800000 },
      { ad: 'Eğitim hizmet gelirleri', kategori: 'Diğer Gelirler', tutar: 4500000 },
      { ad: 'Sertifika / kurs gelirleri', kategori: 'Diğer Gelirler', tutar: 3100000 },
      { ad: 'Diğer çeşitli gelirler', kategori: 'Diğer Gelirler', tutar: 2500000 },
    ],
    monthly: [5600000, 5200000, 6500000, 5900000, 6300000, 6900000, 5500000, 5200000, 6700000, 6200000, 7000000, 7800000],
  },
  2026: {
    categories: {
      'Teşebbüs ve Mülkiyet': 31200000,
      'Bağış ve Yardımlar': 8600000,
      'Diğer Gelirler': 5800000,
    },
    items: [
      { ad: 'Kira gelirleri', kategori: 'Teşebbüs ve Mülkiyet', tutar: 11800000 },
      { ad: 'İşletme gelirleri', kategori: 'Teşebbüs ve Mülkiyet', tutar: 10500000 },
      { ad: 'Mülkiyet satış / kullanım', kategori: 'Teşebbüs ve Mülkiyet', tutar: 8900000 },
      { ad: 'Kurumsal bağışlar', kategori: 'Bağış ve Yardımlar', tutar: 4800000 },
      { ad: 'Bireysel bağışlar', kategori: 'Bağış ve Yardımlar', tutar: 2100000 },
      { ad: 'Proje yardımları', kategori: 'Bağış ve Yardımlar', tutar: 1700000 },
      { ad: 'Eğitim hizmet gelirleri', kategori: 'Diğer Gelirler', tutar: 2600000 },
      { ad: 'Sertifika / kurs gelirleri', kategori: 'Diğer Gelirler', tutar: 1800000 },
      { ad: 'Diğer çeşitli gelirler', kategori: 'Diğer Gelirler', tutar: 1400000 },
    ],
    monthly: [6800000, 6200000, 7100000, 6900000, 7400000, 7200000, 0, 0, 0, 0, 0, 0],
  },
};

export const INCOME_YEARS = [2026, 2025, 2024];

export const DEFAULT_INCOME_YEAR = 2026;

export function fmt(n) {
  return Number(n).toLocaleString('tr-TR') + ' ₺';
}

export function getYearData(year) {
  return yearlyData[year];
}

export function getIncomeTotal(categories) {
  return INCOME_CATEGORIES.reduce((sum, key) => sum + categories[key], 0);
}

export function getIncomeKpis(year) {
  const data = getYearData(year);
  const cats = data.categories;
  const tesebbus = cats['Teşebbüs ve Mülkiyet'];
  const bagis = cats['Bağış ve Yardımlar'];
  const diger = cats['Diğer Gelirler'];
  const toplam = getIncomeTotal(cats);

  return {
    toplam,
    tesebbus,
    bagis,
    diger,
    yearSub: `${year} yılı`,
  };
}

export function getTypeCards(year) {
  const data = getYearData(year);
  const cats = data.categories;
  const toplam = getIncomeTotal(cats);

  return INCOME_CATEGORIES.map((ad) => {
    const tutar = cats[ad];
    const color = CATEGORY_COLORS[ad];
    const pct = Math.round((tutar / toplam) * 100);

    return { ad, tutar, color, pct };
  });
}

export function getTableRows(year) {
  const data = getYearData(year);
  const toplam = getIncomeTotal(data.categories);

  return data.items.map((item) => ({
    ...item,
    pct: ((item.tutar / toplam) * 100).toFixed(1),
    color: CATEGORY_COLORS[item.kategori],
  }));
}
