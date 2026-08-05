import { useMemo } from 'react';
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
  faculties,
  fmt,
  getFacultyRowTotal,
  getGraduateKpis,
  getLevelTotals,
  GRADUATE_YEARS,
  LEVEL_COLORS,
  LEVELS,
  yearlyByLevel,
} from '../../data/studentGraduatesData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import './StudentGraduates.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
);

ChartJS.defaults.color = '#6b7280';
ChartJS.defaults.font.family = 'Helvetica, Arial, sans-serif';

const TEXT_COLOR = '#6b7280';
const GRID_COLOR = 'rgba(0, 0, 0, 0.06)';

/**
 * Mezun Sayısı — kaynak: mezun.html + mezun.js
 */
function StudentGraduates() {
  const kpis = useMemo(() => getGraduateKpis(), []);
  const levelTotals = useMemo(() => getLevelTotals(), []);

  const son3ChartData = useMemo(
    () => ({
      labels: GRADUATE_YEARS.map(String),
      datasets: LEVELS.map((level) => ({
        label: level,
        data: GRADUATE_YEARS.map((year) => yearlyByLevel[year][level]),
        backgroundColor: LEVEL_COLORS[level],
        borderRadius: 4,
        borderSkipped: false,
      })),
    }),
    [],
  );

  const son3ChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: { boxWidth: 12, padding: 12, color: TEXT_COLOR },
        },
      },
      scales: {
        x: {
          stacked: true,
          ticks: { color: TEXT_COLOR },
          grid: { display: false },
        },
        y: {
          stacked: true,
          beginAtZero: true,
          ticks: { color: TEXT_COLOR },
          grid: { color: GRID_COLOR },
        },
      },
    }),
    [],
  );

  const dereceChartData = useMemo(
    () => ({
      labels: LEVELS,
      datasets: [
        {
          data: LEVELS.map((level) => levelTotals[level]),
          backgroundColor: LEVELS.map((level) => LEVEL_COLORS[level]),
          borderWidth: 0,
          hoverOffset: 6,
        },
      ],
    }),
    [levelTotals],
  );

  const dereceChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '60%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { boxWidth: 12, padding: 14, color: TEXT_COLOR },
        },
      },
    }),
    [],
  );

  const handleExport = () => {
    const rows = [
      ['Fakülte', '2024', '2025', '2026', 'Toplam', 'Doktora'],
      ...faculties.map((faculty) => [
        faculty.ad,
        faculty.y2024,
        faculty.y2025,
        faculty.y2026,
        getFacultyRowTotal(faculty),
        faculty.doktora,
      ]),
    ];
    const bom = '\uFEFF';
    const csv = rows.map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([bom + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'mezun-verileri.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mezun-module">
      <section className="kpi-grid" aria-label="Mezun özetleri">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Mezun</span>
            <div className="kpi-icon icon-indigo">
              <i className="fa-solid fa-user-graduate" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.toplamMezun)}</h3>
            <div className="kpi-subtext">
              <span>Tüm yıllar toplamı</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Doktora Mezunu</span>
            <div className="kpi-icon icon-amber">
              <i className="fa-solid fa-graduation-cap" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.doktoraToplam)}</h3>
            <div className="kpi-subtext">
              <span>Toplam doktora mezunu</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Son 3 Yıl Mezun</span>
            <div className="kpi-icon icon-emerald">
              <i className="fa-solid fa-calendar-check" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.son3Toplam)}</h3>
            <div className="kpi-subtext">
              <span>{kpis.son3Sub}</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Bu Yıl Mezun</span>
            <div className="kpi-icon icon-cyan">
              <i className="fa-solid fa-chart-line" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.buYil)}</h3>
            <div className="kpi-subtext">
              <span>2026 yılı</span>
            </div>
          </div>
        </div>
      </section>

      <div className="mezun-level-row">
        {LEVELS.map((level) => {
          const count = levelTotals[level];
          const color = LEVEL_COLORS[level];
          const pct = Math.round((count / kpis.son3Toplam) * 100);

          return (
            <div
              key={level}
              className="mezun-level-card"
              style={{ '--mz-color': color }}
            >
              <div className="mezun-level-head">
                <span
                  className="mezun-level-ico"
                  style={{ background: `${color}22`, color }}
                >
                  <i className="fa-solid fa-graduation-cap" />
                </span>
                <div>
                  <h3 className="mezun-level-title">{level}</h3>
                  <p className="mezun-level-sub">
                    Son 3 yıl · %{pct}
                  </p>
                </div>
              </div>
              <p className="mezun-level-value">{fmt(count)}</p>
              <div className="mezun-progress-track">
                <div
                  className="mezun-progress-bar"
                  style={{ width: `${pct}%`, background: color }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mezun-charts-row">
        <section className="section-card" aria-label="Son 3 yıl mezun grafiği">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-column icon-title" /> Son 3 Yıl
                Mezun Sayısı
              </h2>
              <p>Yıllara ve dereceye göre mezun dağılımı</p>
            </div>
          </div>
          <div className="chart-wrap chart-tall">
            <Bar data={son3ChartData} options={son3ChartOptions} />
          </div>
        </section>

        <section className="section-card" aria-label="Derece dağılımı">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-pie icon-title" /> Derece
                Dağılımı
              </h2>
              <p>Önlisans, lisans, yüksek lisans, doktora</p>
            </div>
          </div>
          <div className="chart-wrap chart-tall">
            <Doughnut data={dereceChartData} options={dereceChartOptions} />
          </div>
        </section>
      </div>

      <section className="section-card" aria-label="Fakülte mezun tablosu">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-table-list icon-title" /> Fakülteye Göre
              Mezunlar
            </h2>
            <p>Son 3 yılda fakültelere göre mezun sayıları</p>
          </div>
          <button
            type="button"
            className="export-btn"
            onClick={handleExport}
          >
            <i className="fa-solid fa-file-excel" /> Excel
          </button>
        </div>
        <div className="mezun-table-wrap">
          <table className="mezun-table">
            <thead>
              <tr>
                <th>Fakülte</th>
                <th className="num">2024</th>
                <th className="num">2025</th>
                <th className="num">2026</th>
                <th className="num">Toplam</th>
                <th className="num">Doktora</th>
              </tr>
            </thead>
            <tbody>
              {faculties.map((faculty) => {
                const total = getFacultyRowTotal(faculty);
                return (
                  <tr key={faculty.ad}>
                    <td>
                      <strong>{faculty.ad}</strong>
                    </td>
                    <td className="num">{fmt(faculty.y2024)}</td>
                    <td className="num">{fmt(faculty.y2025)}</td>
                    <td className="num">{fmt(faculty.y2026)}</td>
                    <td className="num">
                      <strong>{fmt(total)}</strong>
                    </td>
                    <td className="num">{fmt(faculty.doktora)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default StudentGraduates;
