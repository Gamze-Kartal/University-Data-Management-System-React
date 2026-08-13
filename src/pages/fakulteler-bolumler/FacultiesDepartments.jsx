import { useEffect, useMemo, useState } from 'react';
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';
import FacultyDetailModal from '../../components/modals/FacultyDetailModal';
import {
  FACULTY_CARD_ACCENTS,
  FACULTY_CHART_COLORS,
  fmt,
  pct,
  rateClass,
  shortFacultyLabel,
} from '../../data/facultiesDepartmentsData';
import {
  getFacultiesOverview,
  getFacultyDetails,
} from '../../services/facultyApi';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './FacultiesDepartments.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
);

const TEXT_COLOR = '#475569';
const GRID_COLOR = 'rgba(0, 0, 0, 0.06)';

function FacultiesDepartments() {
  const [overview, setOverview] = useState(null);
  const [selectedFaculty, setSelectedFaculty] = useState(null);

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const data = await getFacultiesOverview();
        setOverview(data);
        console.log('Fakülteler overview API cevabı:', data);
      } catch (error) {
        console.error('Fakülteler overview API hatası:', error);
      }
    };

    fetchOverview();
  }, []);

  const generalStatistics = overview?.generalStatistics ?? {};
  const facultyCards = overview?.facultyCards ?? [];
  const facultyList = overview?.facultyList ?? [];
  const facultyStudentDistribution = overview?.facultyStudentDistribution ?? [];
  const academicStaffDistribution = overview?.academicStaffDistribution ?? [];
  const topDepartments = overview?.mostPopularDepartments ?? [];

  const avgDepts =
    generalStatistics.totalFacultyCount
      ? (
          (generalStatistics.totalDepartmentCount ?? 0) /
          generalStatistics.totalFacultyCount
        ).toFixed(1)
      : '0';

  const chartLabels = useMemo(
    () =>
      facultyStudentDistribution.map((item) =>
        shortFacultyLabel(item.facultyName),
      ),
    [facultyStudentDistribution],
  );

  const studentBarData = useMemo(
    () => ({
      labels: chartLabels,
      datasets: [
        {
          label: 'Öğrenci Sayısı',
          data: facultyStudentDistribution.map((item) => item.studentCount),
          backgroundColor: FACULTY_CHART_COLORS,
          borderRadius: 8,
          borderSkipped: false,
          barThickness: 28,
        },
      ],
    }),
    [chartLabels, facultyStudentDistribution],
  );

  const studentBarOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1e293b',
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: (ctx) => ` Toplam: ${fmt(ctx.parsed.y)} Öğrenci`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: TEXT_COLOR, font: { weight: '600', size: 10 } },
        },
        y: {
          grid: { color: GRID_COLOR },
          ticks: { color: TEXT_COLOR },
          border: { dash: [4, 4] },
        },
      },
    }),
    [],
  );

  const academicPieData = useMemo(
    () => ({
      labels: academicStaffDistribution.map((item) =>
        shortFacultyLabel(item.facultyName),
      ),
      datasets: [
        {
          data: academicStaffDistribution.map(
            (item) => item.academicStaffCount,
          ),
          backgroundColor: FACULTY_CHART_COLORS,
          borderWidth: 3,
          borderColor: '#ffffff',
        },
      ],
    }),
    [academicStaffDistribution],
  );

  const academicPieOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right',
          labels: {
            color: TEXT_COLOR,
            padding: 10,
            usePointStyle: true,
            pointStyle: 'circle',
            font: { weight: '600', size: 11 },
          },
        },
        tooltip: {
          backgroundColor: '#1e293b',
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: (ctx) => ` ${ctx.label}: ${fmt(ctx.parsed)} Akademisyen`,
          },
        },
      },
    }),
    [],
  );

  const deptBarData = useMemo(
    () => ({
      labels: topDepartments.map((item) => item.departmentName),
      datasets: [
        {
          label: 'Öğrenci Sayısı',
          data: topDepartments.map((item) => item.studentCount),
          backgroundColor: '#6366f1',
          borderRadius: 6,
          borderSkipped: false,
          barThickness: 22,
        },
      ],
    }),
    [topDepartments],
  );

  const deptBarOptions = useMemo(
    () => ({
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => ` ${fmt(ctx.parsed.x)} Öğrenci`,
          },
        },
      },
      scales: {
        x: {
          grid: { color: GRID_COLOR },
          ticks: { color: TEXT_COLOR },
          beginAtZero: true,
        },
        y: {
          grid: { display: false },
          ticks: { color: TEXT_COLOR, font: { weight: '600', size: 11 } },
        },
      },
    }),
    [],
  );

  const handleFacultyDetail = async (faculty) => {
    try {
      const data = await getFacultyDetails(faculty.facultyId);

      setSelectedFaculty({
        facultyId: faculty.facultyId,
        name: data.facultyInfo?.facultyName ?? faculty.facultyName,
        dean: data.facultyInfo?.deanName ?? '',
        deptCount: data.facultyInfo?.totalDepartmentCount ?? 0,
        academics: data.facultyInfo?.totalAcademicStaffCount ?? 0,
        students: data.facultyInfo?.totalStudentCount ?? 0,
        graduates: data.facultyInfo?.graduateCount ?? 0,
        occupancy: data.facultyInfo?.occupancyRate ?? 0,
        successRate: data.facultyInfo?.successRate ?? 0,
        departments: (data.departmentList ?? []).map((department) => ({
          name: department.departmentName,
          academics: department.academicStaffCount,
          students: department.studentCount,
          graduates: department.graduateCount,
          gpa: department.gpaAverage,
          occupancy: department.occupancyRate,
          courses: department.courseCount,
        })),
      });

      console.log('Fakülte detay API cevabı:', data);
    } catch (error) {
      console.error('Fakülte detay API hatası:', error);
    }
  };

  return (
    <div className="fac-module">
      <section className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Fakülte</span>
            <div className="kpi-icon icon-indigo">
              <i className="fa-solid fa-building-columns" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">
              {generalStatistics.totalFacultyCount ?? 0}
            </h3>
            <div className="kpi-subtext">
              <span>Aktif akademik birim</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Bölüm</span>
            <div className="kpi-icon icon-emerald">
              <i className="fa-solid fa-diagram-project" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">
              {generalStatistics.totalDepartmentCount ?? 0}
            </h3>
            <div className="kpi-subtext">
              <span>{avgDepts}</span> bölüm/fakülte
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Akademisyen</span>
            <div className="kpi-icon icon-purple">
              <i className="fa-solid fa-user-tie" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">
              {fmt(generalStatistics.totalAcademicStaffCount ?? 0)}
            </h3>
            <div className="kpi-trend trend-up">
              <i className="fa-solid fa-arrow-trend-up" />
              <span>Toplam akademik kadro</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Öğrenci</span>
            <div className="kpi-icon icon-cyan">
              <i className="fa-solid fa-user-graduate" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">
              {fmt(generalStatistics.totalStudentCount ?? 0)}
            </h3>
            <div className="kpi-subtext">
              <span>Fakültelerde kayıtlı</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">En Büyük Fakülte</span>
            <div className="kpi-icon icon-amber">
              <i className="fa-solid fa-trophy" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">
              {generalStatistics.largestFacultyName ?? '—'}
            </h3>
            <div className="kpi-subtext">
              <span>
                {fmt(generalStatistics.largestFacultyStudentCount ?? 0)} öğrenci
              </span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Araştırma Projesi</span>
            <div className="kpi-icon icon-rose">
              <i className="fa-solid fa-flask" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">
              {generalStatistics.activeResearchProjectCount ?? 0}
            </h3>
            <div className="kpi-subtext">
              <span>Aktif projeler</span>
            </div>
          </div>
        </div>
      </section>

      <section className="faculty-cards-section">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-grid-2 icon-title" /> Fakülteler
            </h2>
            <p>Tüm fakültelerin özet bilgileri ve durumları</p>
          </div>
        </div>

        <div className="faculty-cards-grid">
          {facultyCards.map((faculty, index) => {
            const accent =
              FACULTY_CARD_ACCENTS[index % FACULTY_CARD_ACCENTS.length];

            return (
              <article
                className="fac-card"
                key={`${faculty.facultyName}-${index}`}
                style={{ '--fac-accent': accent }}
              >
                <h4>
                  <i className="fa-solid fa-building-columns" />{' '}
                  {faculty.facultyName}
                </h4>

                <ul className="fac-card-list">
                  <li>
                    <span className="fac-card-meta">
                      <i className="fa-solid fa-user-tie" /> Dekan
                    </span>
                    <strong>{faculty.deanName}</strong>
                  </li>
                  <li>
                    <span className="fac-card-meta">
                      <i className="fa-solid fa-diagram-project" /> Bölüm Sayısı
                    </span>
                    <strong>{faculty.departmentCount}</strong>
                  </li>
                  <li>
                    <span className="fac-card-meta">
                      <i className="fa-solid fa-chalkboard-user" /> Akademisyen
                    </span>
                    <strong>{fmt(faculty.academicStaffCount)}</strong>
                  </li>
                  <li>
                    <span className="fac-card-meta">
                      <i className="fa-solid fa-user-graduate" /> Öğrenci
                    </span>
                    <strong>{fmt(faculty.studentCount)}</strong>
                  </li>
                  <li>
                    <span className="fac-card-meta">
                      <i className="fa-solid fa-flask" /> Araştırma Projesi
                    </span>
                    <strong>{faculty.researchProjectCount}</strong>
                  </li>
                  <li>
                    <span className="fac-card-meta">
                      <i className="fa-solid fa-book" /> Yayın Sayısı
                    </span>
                    <strong>{fmt(faculty.publicationCount)}</strong>
                  </li>
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section className="charts-row grid-2">
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3>
                <i className="fa-solid fa-chart-column icon-title" /> Fakülte
                Öğrenci Dağılımı
              </h3>
              <p>Fakültelere göre öğrenci sayıları</p>
            </div>
          </div>
          <div className="chart-container main-bar-container">
            <Bar data={studentBarData} options={studentBarOptions} />
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3>
                <i className="fa-solid fa-chart-pie icon-title" /> Akademisyen
                Dağılımı
              </h3>
              <p>Fakültelere göre akademisyen sayıları</p>
            </div>
          </div>
          <div className="chart-container donut-container">
            <Pie data={academicPieData} options={academicPieOptions} />
          </div>
        </div>
      </section>

      <section className="charts-row single-row">
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3>
                <i className="fa-solid fa-chart-bar icon-title" /> En Popüler
                Bölümler
              </h3>
              <p>Öğrenci sayısına göre öne çıkan bölümler</p>
            </div>
          </div>
          <div className="chart-container main-bar-container">
            <Bar data={deptBarData} options={deptBarOptions} />
          </div>
        </div>
      </section>

      <section className="table-section">
        <div className="section-card">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-table icon-title" /> Fakülte Detay
                Tablosu
              </h2>
              <p>Tüm fakültelerin detaylı istatistikleri</p>
            </div>
          </div>

          <div className="table-responsive">
            <table className="faculty-table">
              <thead>
                <tr>
                  <th>Fakülte</th>
                  <th>Bölüm</th>
                  <th>Akademisyen</th>
                  <th>Öğrenci</th>
                  <th>Mezun</th>
                  <th>Doluluk</th>
                  <th>Başarı</th>
                  <th>İşlem</th>
                </tr>
              </thead>

              <tbody>
                {facultyList.map((faculty) => (
                  <tr key={faculty.facultyId}>
                    <td>{faculty.facultyName}</td>
                    <td>{faculty.departmentCount}</td>
                    <td>{fmt(faculty.academicStaffCount)}</td>
                    <td>{fmt(faculty.studentCount)}</td>
                    <td>{fmt(faculty.graduateCount)}</td>
                    <td>
                      <span
                        className={`fac-rate ${rateClass(
                          faculty.occupancyRate,
                          90,
                          80,
                        )}`}
                      >
                        {pct(faculty.occupancyRate)}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`fac-rate ${rateClass(
                          faculty.successRate,
                          85,
                          75,
                        )}`}
                      >
                        {pct(faculty.successRate)}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="pub-view-btn"
                        title="Fakülte detayını gör"
                        onClick={() => handleFacultyDetail(faculty)}
                      >
                        <i className="fa-solid fa-eye" /> Detay
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <FacultyDetailModal
        faculty={selectedFaculty}
        onClose={() => setSelectedFaculty(null)}
      />
    </div>
  );
}

export default FacultiesDepartments;