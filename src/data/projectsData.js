/**
 * Projeler — kaynak: projeler.js
 */

export const projects = [
  {
    id: 'PRJ-2024-001',
    name: 'Yapay Zeka Destekli Tıbbi Görüntü Analizi',
    manager: 'Prof. Dr. Ayşe Demir',
    type: 'BAP Projesi',
    unit: 'Tıp Fakültesi',
    startDate: '15.03.2024',
    endDate: '14.03.2026',
    totalBudget: 450000,
    remainingBudget: 280000,
    progress: 38,
    status: 'Aktif',
  },
  {
    id: 'PRJ-2024-002',
    name: 'Akıllı Şehir Enerji Yönetim Sistemi',
    manager: 'Doç. Dr. Mehmet Kaya',
    type: 'TÜBİTAK Projesi',
    unit: 'Mühendislik Fakültesi',
    startDate: '10.01.2024',
    endDate: '31.12.2025',
    totalBudget: 320000,
    remainingBudget: 95000,
    progress: 70,
    status: 'Aktif',
  },
  {
    id: 'PRJ-2023-015',
    name: 'Sürdürülebilir Tarım Teknolojileri',
    manager: 'Dr. Zeynep Çelik',
    type: 'AB Projesi',
    unit: 'Ziraat Fakültesi',
    startDate: '01.06.2023',
    endDate: '31.05.2025',
    totalBudget: 280000,
    remainingBudget: 12000,
    progress: 96,
    status: 'Tamamlanmak Üzere',
  },
  {
    id: 'PRJ-2023-008',
    name: 'Türkçe Dil Bilgisi Veri Tabanı',
    manager: 'Prof. Dr. Elif Yıldız',
    type: 'BAP Projesi',
    unit: 'Fen-Edebiyat Fakültesi',
    startDate: '01.09.2023',
    endDate: '31.12.2024',
    totalBudget: 150000,
    remainingBudget: 25000,
    progress: 83,
    status: 'Aktif',
  },
  {
    id: 'PRJ-2022-042',
    name: 'Mikroplastik Araştırmaları',
    manager: 'Doç. Dr. Can Öztürk',
    type: 'TÜBİTAK Projesi',
    unit: 'Deniz Bilimleri Fakültesi',
    startDate: '15.04.2022',
    endDate: '14.04.2024',
    totalBudget: 380000,
    remainingBudget: 0,
    progress: 100,
    status: 'Tamamlandı',
  },
  {
    id: 'PRJ-2024-006',
    name: 'Finansal Piyasalar Makroekonomik Analizi',
    manager: 'Prof. Dr. Burak Arslan',
    type: 'BAP Projesi',
    unit: 'İktisadi ve İdari Bilimler Fakültesi',
    startDate: '01.02.2024',
    endDate: '31.08.2025',
    totalBudget: 175000,
    remainingBudget: 14000,
    progress: 92,
    status: 'Aktif',
  },
];

export function formatMoney(n) {
  return `${Number(n || 0).toLocaleString('tr-TR')} ₺`;
}

export function formatCount(n) {
  return Number(n || 0).toLocaleString('tr-TR');
}

export function normalizeTr(str) {
  return String(str || '')
    .toLocaleLowerCase('tr-TR')
    .normalize('NFC')
    .replace(/\s+/g, ' ')
    .trim();
}

export function typeClass(type) {
  if (type === 'BAP Projesi') return 'badge-type--bap';
  if (type === 'TÜBİTAK Projesi') return 'badge-type--tubitak';
  if (type === 'AB Projesi') return 'badge-type--ab';
  return 'badge-type--bap';
}

export function statusClass(status) {
  if (status === 'Aktif') return 'badge-status--aktif';
  if (status === 'Tamamlandı') return 'badge-status--tamamlandi';
  if (status === 'Tamamlanmak Üzere') return 'badge-status--yakinda';
  return 'badge-status--aktif';
}

export function spentBudget(project) {
  return Math.max(
    0,
    (Number(project.totalBudget) || 0) - (Number(project.remainingBudget) || 0),
  );
}

export function computeProjectKpis(list = projects) {
  const totalBudget = list.reduce((s, p) => s + (Number(p.totalBudget) || 0), 0);
  const remainingBudget = list.reduce(
    (s, p) => s + (Number(p.remainingBudget) || 0),
    0,
  );
  const activeCount = list.filter(
    (p) => p.status === 'Aktif' || p.status === 'Tamamlanmak Üzere',
  ).length;
  const completedCount = list.filter((p) => p.status === 'Tamamlandı').length;
  const avgBudget = list.length ? Math.round(totalBudget / list.length) : 0;

  return {
    totalProjects: list.length,
    totalBudget,
    remainingBudget,
    activeCount,
    completedCount,
    avgBudget,
  };
}

export function getProjectTypes(list = projects) {
  return [...new Set(list.map((p) => p.type))].sort((a, b) =>
    a.localeCompare(b, 'tr'),
  );
}

export function getProjectUnits(list = projects) {
  return [...new Set(list.map((p) => p.unit))].sort((a, b) =>
    a.localeCompare(b, 'tr'),
  );
}

export function filterProjects(list, { nameQuery, managerQuery, type, unit }) {
  const name = normalizeTr(nameQuery);
  const manager = normalizeTr(managerQuery);

  return list.filter((p) => {
    if (name && !normalizeTr(p.name).includes(name)) return false;
    if (manager && !normalizeTr(p.manager).includes(manager)) return false;
    if (type && p.type !== type) return false;
    if (unit && p.unit !== unit) return false;
    return true;
  });
}
