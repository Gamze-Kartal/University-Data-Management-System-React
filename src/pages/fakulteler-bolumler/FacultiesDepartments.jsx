import { useMemo, useState } from 'react';
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import { Bar, Line, Pie } from 'react-chartjs-2';
import FacultyDetailModal from '../../components/modals/FacultyDetailModal';
import {
  ACTIVE_RESEARCH_PROJECTS,
  FACULTY_CARD_ACCENTS,
  FACULTY_CHART_COLORS,
  computeKpis,
  faculties,
  fmt,
  getTopDepartments,
  pct,
  rateClass,
  shortFacultyLabel,
  successTrend,
} from '../../data/facultiesDepartmentsData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './FacultiesDepartments.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
);

const TEXT_COLOR = '#475569';
const GRID_COLOR = 'rgba(0, 0, 0, 0.06)';

function FacultiesDepartments() {
  const [selectedFaculty, setSelectedFaculty] = useState(null);

  const kpis = useMemo(() => computeKpis(faculties), []);
  const topDepartments = useMemo(() => getTopDepartments(12, faculties), []);
  const chartLabels = useMemo(
    () => faculties.map((f) => shortFacultyLabel(f.name)),
    [],
  );

  const studentBarData = useMemo(
    () => ({
      labels: chartLabels,
      datasets: [
        {
          label: 'Öğrenci Sayısı',
          data: faculties.map((f) => f.students),
          backgroundColor: FACULTY_CHART_COLORS,
          borderRadius: 8,
          borderSkipped: false,
          barThickness: 28,
        },
      ],
    }),
    [chartLabels],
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
      labels: chartLabels,
      datasets: [
        {
          data: faculties.map((f) => f.academics),
          backgroundColor: FACULTY_CHART_COLORS,
          borderWidth: 3,
          borderColor: '#ffffff',
        },
      ],
    }),
    [chartLabels],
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
      labels: topDepartments.map((d) => d.name),
      datasets: [
        {
          label: 'Öğrenci Sayısı',
          data: topDepartments.map((d) => d.students),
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

  const successLineData = useMemo(
    () => ({
      labels: successTrend.years,
      datasets: [
        {
          label: 'Mezun Sayısı',
          data: successTrend.graduates,
          borderColor: '#6366f1',
          backgroundColor: 'rgba(99, 102, 241, 0.1)',
          tension: 0.35,
          pointRadius: 5,
          borderWidth: 2.5,
          yAxisID: 'y',
        },
        {
          label: 'Ortalama GANO',
          data: successTrend.avgGpa,
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          tension: 0.35,
          pointRadius: 5,
          borderWidth: 2.5,
          yAxisID: 'y1',
        },
        {
          label: 'Akademisyen Artışı',
          data: successTrend.academics,
          borderColor: '#f59e0b',
          backgroundColor: 'rgba(245, 158, 11, 0.1)',
          tension: 0.35,
          pointRadius: 5,
          borderWidth: 2.5,
          yAxisID: 'y',
        },
      ],
    }),
    [],
  );

  const successLineOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: TEXT_COLOR, usePointStyle: true, padding: 18 },
        },
        tooltip: {
          callbacks: {
            label: (ctx) => {
              if (ctx.dataset.label === 'Ortalama GANO') {
                return ` ${ctx.dataset.label}: ${ctx.parsed.y.toFixed(2)}`;
              }
              return ` ${ctx.dataset.label}: ${fmt(ctx.parsed.y)}`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: { color: GRID_COLOR },
          ticks: { color: TEXT_COLOR },
        },
        y: {
          type: 'linear',
          position: 'left',
          grid: { color: GRID_COLOR },
          ticks: { color: TEXT_COLOR },
          title: {
            display: true,
            text: 'Sayı',
            color: TEXT_COLOR,
            font: { size: 11 },
          },
        },
        y1: {
          type: 'linear',
          position: 'right',
          min: 2.8,
          max: 3.4,
          grid: { drawOnChartArea: false },
          ticks: {
            color: '#10b981',
            callback: (v) => Number(v).toFixed(2),
          },
          title: {
            display: true,
            text: 'GANO',
            color: '#10b981',
            font: { size: 11 },
          },
        },
      },
    }),
    [],
  );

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
            <h3 className="kpi-value">{kpis.totalFaculties}</h3>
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
            <h3 className="kpi-value">{kpis.totalDepts}</h3>
            <div className="kpi-subtext">
              <span>{kpis.avgDepts}</span> bölüm/fakülte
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
            <h3 className="kpi-value">{fmt(kpis.totalAcademics)}</h3>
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
            <h3 className="kpi-value">{fmt(kpis.totalStudents)}</h3>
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
            <h3 className="kpi-value">{kpis.largestName}</h3>
            <div className="kpi-subtext">
              <span>{fmt(kpis.largestStudents)} öğrenci</span>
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
            <h3 className="kpi-value">{ACTIVE_RESEARCH_PROJECTS}</h3>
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
          {faculties.map((f, i) => {
            const accent = FACULTY_CARD_ACCENTS[i % FACULTY_CARD_ACCENTS.length];
            return (
              <article
                className="fac-card"
                key={f.id}
                style={{ '--fac-accent': accent }}
              >
                <h4>
                  <i className="fa-solid fa-building-columns" /> {f.name}
                </h4>
                <ul className="fac-card-list">
                  <li>
                    <span className="fac-card-meta">
                      <i className="fa-solid fa-user-tie" /> Dekan
                    </span>
                    <strong>{f.dean}</strong>
                  </li>
                  <li>
                    <span className="fac-card-meta">
                      <i className="fa-solid fa-diagram-project" /> Bölüm Sayısı
                    </span>
                    <strong>{f.deptCount}</strong>
                  </li>
                  <li>
                    <span className="fac-card-meta">
                      <i className="fa-solid fa-chalkboard-user" /> Akademisyen
                    </span>
                    <strong>{fmt(f.academics)}</strong>
                  </li>
                  <li>
                    <span className="fac-card-meta">
                      <i className="fa-solid fa-user-graduate" /> Öğrenci
                    </span>
                    <strong>{fmt(f.students)}</strong>
                  </li>
                  <li>
                    <span className="fac-card-meta">
                      <i className="fa-solid fa-flask" /> Araştırma Projesi
                    </span>
                    <strong>{f.researchProjects}</strong>
                  </li>
                  <li>
                    <span className="fac-card-meta">
                      <i className="fa-solid fa-book" /> Yayın Sayısı
                    </span>
                    <strong>{fmt(f.publications)}</strong>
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
              <p>Öğrenci sayısına göre ilk 12 bölüm</p>
            </div>
          </div>
          <div className="chart-container main-bar-container">
            <Bar data={deptBarData} options={deptBarOptions} />
          </div>
        </div>
      </section>

      <section className="charts-row single-row">
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3>
                <i className="fa-solid fa-chart-line icon-title" /> Başarı
                Trendleri
              </h3>
              <p>
                Yıllara göre mezun sayısı, ortalama GANO ve akademisyen artışı
              </p>
            </div>
          </div>
          <div className="chart-container main-bar-container">
            <Line data={successLineData} options={successLineOptions} />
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
                {faculties.map((f) => (
                  <tr key={f.id}>
                    <td>{f.name}</td>
                    <td>{f.deptCount}</td>
                    <td>{fmt(f.academics)}</td>
                    <td>{fmt(f.students)}</td>
                    <td>{fmt(f.graduates)}</td>
                    <td>
                      <span
                        className={`fac-rate ${rateClass(f.occupancy, 90, 80)}`}
                      >
                        {pct(f.occupancy)}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`fac-rate ${rateClass(f.successRate, 85, 75)}`}
                      >
                        {pct(f.successRate)}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="pub-view-btn"
                        title="Fakülte detayını gör"
                        onClick={() => setSelectedFaculty(f)}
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
