/**
 * Fakülteler & Bölümler — kaynak: fakulteler-bolumler.js
 */

export const faculties = [
  {
    id: 0,
    name: 'Mühendislik Fakültesi',
    dean: 'Prof. Dr. Mehmet Kaya',
    deptCount: 8,
    academics: 285,
    students: 4850,
    graduates: 820,
    occupancy: 94,
    successRate: 88,
    researchProjects: 42,
    publications: 1480,
    status: 'excellent',
    departments: [
      { name: 'Bilgisayar Mühendisliği', academics: 45, students: 920, graduates: 145, gpa: 3.18, occupancy: 96, courses: 48 },
      { name: 'Elektrik-Elektronik Mühendisliği', academics: 38, students: 780, graduates: 118, gpa: 3.12, occupancy: 93, courses: 44 },
      { name: 'Endüstri Mühendisliği', academics: 32, students: 640, graduates: 102, gpa: 3.21, occupancy: 91, courses: 38 },
      { name: 'Makine Mühendisliği', academics: 36, students: 710, graduates: 112, gpa: 3.08, occupancy: 92, courses: 42 },
      { name: 'İnşaat Mühendisliği', academics: 34, students: 680, graduates: 108, gpa: 3.05, occupancy: 89, courses: 40 },
      { name: 'Kimya Mühendisliği', academics: 30, students: 520, graduates: 85, gpa: 3.14, occupancy: 88, courses: 36 },
      { name: 'Çevre Mühendisliği', academics: 28, students: 380, graduates: 62, gpa: 3.1, occupancy: 85, courses: 32 },
      { name: 'Biyomedikal Mühendisliği', academics: 42, students: 220, graduates: 88, gpa: 3.24, occupancy: 97, courses: 28 },
    ],
  },
  {
    id: 1,
    name: 'Tıp Fakültesi',
    dean: 'Prof. Dr. Ayşe Demir',
    deptCount: 5,
    academics: 312,
    students: 3920,
    graduates: 580,
    occupancy: 98,
    successRate: 92,
    researchProjects: 38,
    publications: 860,
    status: 'excellent',
    departments: [
      { name: 'Temel Tıp Bilimleri', academics: 78, students: 980, graduates: 145, gpa: 3.22, occupancy: 99, courses: 52 },
      { name: 'Dahili Tıp Bilimleri', academics: 82, students: 820, graduates: 138, gpa: 3.28, occupancy: 98, courses: 48 },
      { name: 'Cerrahi Tıp Bilimleri', academics: 76, students: 780, graduates: 132, gpa: 3.25, occupancy: 97, courses: 46 },
      { name: 'Pediatri', academics: 42, students: 680, graduates: 98, gpa: 3.3, occupancy: 96, courses: 38 },
      { name: 'Halk Sağlığı', academics: 34, students: 660, graduates: 67, gpa: 3.15, occupancy: 94, courses: 34 },
    ],
  },
  {
    id: 2,
    name: 'İktisadi ve İdari Bilimler Fakültesi',
    dean: 'Prof. Dr. Can Öztürk',
    deptCount: 6,
    academics: 198,
    students: 3640,
    graduates: 620,
    occupancy: 89,
    successRate: 84,
    researchProjects: 24,
    publications: 1120,
    status: 'good',
    departments: [
      { name: 'İşletme', academics: 42, students: 820, graduates: 142, gpa: 3.16, occupancy: 91, courses: 40 },
      { name: 'İktisat', academics: 38, students: 720, graduates: 128, gpa: 3.1, occupancy: 88, courses: 38 },
      { name: 'Uluslararası İlişkiler', academics: 32, students: 680, graduates: 118, gpa: 3.08, occupancy: 87, courses: 36 },
      { name: 'Siyaset Bilimi', academics: 30, students: 620, graduates: 105, gpa: 3.05, occupancy: 86, courses: 34 },
      { name: 'Maliye', academics: 28, students: 480, graduates: 82, gpa: 3.12, occupancy: 85, courses: 30 },
      { name: 'Yönetim Bilişim Sistemleri', academics: 28, students: 320, graduates: 45, gpa: 3.2, occupancy: 92, courses: 28 },
    ],
  },
  {
    id: 3,
    name: 'Fen-Edebiyat Fakültesi',
    dean: 'Prof. Dr. Elif Yıldız',
    deptCount: 12,
    academics: 245,
    students: 3120,
    graduates: 540,
    occupancy: 82,
    successRate: 86,
    researchProjects: 31,
    publications: 1260,
    status: 'excellent',
    departments: [
      { name: 'Matematik', academics: 38, students: 420, graduates: 72, gpa: 3.14, occupancy: 84, courses: 36 },
      { name: 'Fizik', academics: 36, students: 380, graduates: 65, gpa: 3.1, occupancy: 82, courses: 34 },
      { name: 'Kimya', academics: 34, students: 360, graduates: 62, gpa: 3.12, occupancy: 83, courses: 32 },
      { name: 'Biyoloji', academics: 32, students: 340, graduates: 58, gpa: 3.08, occupancy: 81, courses: 30 },
      { name: 'Türk Dili ve Edebiyatı', academics: 28, students: 320, graduates: 55, gpa: 3.06, occupancy: 80, courses: 28 },
      { name: 'Tarih', academics: 22, students: 280, graduates: 48, gpa: 3.04, occupancy: 78, courses: 26 },
      { name: 'Coğrafya', academics: 20, students: 240, graduates: 42, gpa: 3.02, occupancy: 77, courses: 24 },
      { name: 'Felsefe', academics: 18, students: 200, graduates: 35, gpa: 3.08, occupancy: 76, courses: 22 },
      { name: 'Psikoloji', academics: 26, students: 380, graduates: 68, gpa: 3.18, occupancy: 88, courses: 32 },
      { name: 'Sosyoloji', academics: 20, students: 220, graduates: 38, gpa: 3.05, occupancy: 79, courses: 24 },
      { name: 'Arkeoloji', academics: 12, students: 120, graduates: 22, gpa: 3.0, occupancy: 72, courses: 18 },
      { name: 'Antropoloji', academics: 9, students: 60, graduates: 15, gpa: 3.02, occupancy: 70, courses: 16 },
    ],
  },
  {
    id: 4,
    name: 'Hukuk Fakültesi',
    dean: 'Prof. Dr. Burak Arslan',
    deptCount: 2,
    academics: 98,
    students: 2850,
    graduates: 480,
    occupancy: 91,
    successRate: 79,
    researchProjects: 12,
    publications: 500,
    status: 'good',
    departments: [
      { name: 'Kamu Hukuku', academics: 52, students: 1480, graduates: 248, gpa: 2.98, occupancy: 92, courses: 42 },
      { name: 'Özel Hukuk', academics: 46, students: 1370, graduates: 232, gpa: 3.02, occupancy: 90, courses: 40 },
    ],
  },
  {
    id: 5,
    name: 'Eğitim Fakültesi',
    dean: 'Prof. Dr. Selin Aktaş',
    deptCount: 7,
    academics: 156,
    students: 2400,
    graduates: 420,
    occupancy: 86,
    successRate: 83,
    researchProjects: 18,
    publications: 980,
    status: 'good',
    departments: [
      { name: 'Eğitim Bilimleri', academics: 28, students: 420, graduates: 72, gpa: 3.1, occupancy: 87, courses: 34 },
      { name: 'İngilizce Öğretmenliği', academics: 24, students: 380, graduates: 65, gpa: 3.08, occupancy: 86, courses: 32 },
      { name: 'Matematik Öğretmenliği', academics: 22, students: 340, graduates: 58, gpa: 3.06, occupancy: 85, courses: 30 },
      { name: 'Fen Bilgisi Öğretmenliği', academics: 20, students: 320, graduates: 55, gpa: 3.04, occupancy: 84, courses: 28 },
      { name: 'Türkçe Öğretmenliği', academics: 22, students: 360, graduates: 62, gpa: 3.05, occupancy: 85, courses: 30 },
      { name: 'Okul Öncesi Öğretmenliği', academics: 22, students: 380, graduates: 68, gpa: 3.12, occupancy: 88, courses: 28 },
      { name: 'Rehberlik ve Psikolojik Danışmanlık', academics: 18, students: 200, graduates: 40, gpa: 3.14, occupancy: 82, courses: 26 },
    ],
  },
  {
    id: 6,
    name: 'Mimarlık Fakültesi',
    dean: 'Prof. Dr. Deniz Korkmaz',
    deptCount: 4,
    academics: 112,
    students: 2100,
    graduates: 360,
    occupancy: 88,
    successRate: 85,
    researchProjects: 15,
    publications: 420,
    status: 'good',
    departments: [
      { name: 'Mimarlık', academics: 42, students: 780, graduates: 132, gpa: 3.08, occupancy: 90, courses: 38 },
      { name: 'Şehir ve Bölge Planlama', academics: 28, students: 520, graduates: 88, gpa: 3.06, occupancy: 87, courses: 32 },
      { name: 'İç Mimarlık', academics: 24, students: 420, graduates: 72, gpa: 3.1, occupancy: 86, courses: 30 },
      { name: 'Endüstri Ürünleri Tasarımı', academics: 18, students: 380, graduates: 68, gpa: 3.12, occupancy: 88, courses: 28 },
    ],
  },
  {
    id: 7,
    name: 'İletişim Fakültesi',
    dean: 'Prof. Dr. Zeynep Çelik',
    deptCount: 3,
    academics: 78,
    students: 1950,
    graduates: 340,
    occupancy: 84,
    successRate: 81,
    researchProjects: 10,
    publications: 380,
    status: 'good',
    departments: [
      { name: 'Gazetecilik', academics: 28, students: 720, graduates: 125, gpa: 3.06, occupancy: 85, courses: 32 },
      { name: 'Halkla İlişkiler ve Tanıtım', academics: 26, students: 680, graduates: 118, gpa: 3.04, occupancy: 84, courses: 30 },
      { name: 'Radyo, Televizyon ve Sinema', academics: 24, students: 550, graduates: 97, gpa: 3.08, occupancy: 83, courses: 28 },
    ],
  },
  {
    id: 8,
    name: 'Güzel Sanatlar Fakültesi',
    dean: 'Prof. Dr. Emre Şahin',
    deptCount: 5,
    academics: 68,
    students: 1420,
    graduates: 240,
    occupancy: 78,
    successRate: 76,
    researchProjects: 8,
    publications: 210,
    status: 'needs-improvement',
    departments: [
      { name: 'Resim', academics: 16, students: 320, graduates: 52, gpa: 3.02, occupancy: 80, courses: 24 },
      { name: 'Heykel', academics: 12, students: 240, graduates: 40, gpa: 2.98, occupancy: 76, courses: 22 },
      { name: 'Grafik Tasarım', academics: 18, students: 380, graduates: 68, gpa: 3.06, occupancy: 82, courses: 26 },
      { name: 'Seramik', academics: 10, students: 220, graduates: 38, gpa: 2.96, occupancy: 74, courses: 20 },
      { name: 'Müzik', academics: 12, students: 260, graduates: 42, gpa: 3.0, occupancy: 75, courses: 22 },
    ],
  },
  {
    id: 9,
    name: 'Diş Hekimliği Fakültesi',
    dean: 'Prof. Dr. Nilüfer Akın',
    deptCount: 3,
    academics: 88,
    students: 1200,
    graduates: 180,
    occupancy: 96,
    successRate: 90,
    researchProjects: 14,
    publications: 340,
    status: 'excellent',
    departments: [
      { name: 'Ağız, Diş ve Çene Cerrahisi', academics: 32, students: 420, graduates: 62, gpa: 3.2, occupancy: 97, courses: 36 },
      { name: 'Ortodonti', academics: 28, students: 380, graduates: 58, gpa: 3.18, occupancy: 96, courses: 32 },
      { name: 'Periodontoloji', academics: 28, students: 400, graduates: 60, gpa: 3.16, occupancy: 95, courses: 34 },
    ],
  },
];

export const successTrend = {
  years: ['2021', '2022', '2023', '2024', '2025'],
  graduates: [4820, 5010, 5180, 5360, 5580],
  avgGpa: [3.02, 3.05, 3.08, 3.11, 3.14],
  academics: [1280, 1310, 1350, 1380, 1420],
};

/** Kaynak HTML’de sabit; JS güncellemez */
export const ACTIVE_RESEARCH_PROJECTS = 212;

export const FACULTY_CARD_ACCENTS = [
  '#f59e0b',
  '#10b981',
  '#6366f1',
  '#06b6d4',
  '#a855f7',
  '#f43f5e',
  '#3b82f6',
  '#84cc16',
  '#eab308',
];

export const FACULTY_CHART_COLORS = [
  '#6366f1',
  '#818cf8',
  '#a855f7',
  '#c084fc',
  '#06b6d4',
  '#22d3ee',
  '#10b981',
  '#34d399',
  '#f59e0b',
  '#fbbf24',
];

export function fmt(n) {
  return Number(n).toLocaleString('tr-TR');
}

export function pct(n) {
  return `%${n}`;
}

export function shortFacultyLabel(name) {
  return String(name).replace(' Fakültesi', ' F.');
}

export function rateClass(value, high, mid) {
  if (value >= high) return 'fac-rate--high';
  if (value >= mid) return 'fac-rate--mid';
  return 'fac-rate--low';
}

/** Kaynak computeKpis — totalFaculties sabit 16 */
export function computeKpis(list = faculties) {
  const totalDepts = list.reduce((s, f) => s + f.deptCount, 0);
  const totalAcademics = list.reduce((s, f) => s + f.academics, 0);
  const totalStudents = list.reduce((s, f) => s + f.students, 0);
  const largest = list.reduce(
    (a, b) => (b.students > a.students ? b : a),
    list[0],
  );
  const avgDepts = (totalDepts / list.length).toFixed(1);

  return {
    totalFaculties: 16,
    totalDepts,
    totalAcademics,
    totalStudents,
    largestName: shortFacultyLabel(largest.name),
    largestStudents: largest.students,
    avgDepts,
  };
}

export function getTopDepartments(limit = 12, list = faculties) {
  return list
    .flatMap((f) => f.departments.map((d) => ({ ...d, faculty: f.name })))
    .sort((a, b) => b.students - a.students)
    .slice(0, limit);
}

export function getFacultyById(id, list = faculties) {
  return list.find((f) => f.id === id) ?? null;
}
