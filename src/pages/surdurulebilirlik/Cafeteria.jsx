import { useMemo, useState } from 'react';
import {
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
import { Bar, Line } from 'react-chartjs-2';
import {
  AVAILABLE_YEARS,
  dailyBreakdown,
  DEFAULT_YEAR,
  fmt,
  fmtNum,
  getCafeteriaKpis,
  getMonthlyTableRows,
  getTodayTotal,
  INCOME_BAR_COLORS,
  MONTHS_SHORT,
  monthlyByYear,
  yearlyIncome,
} from '../../data/cafeteriaData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import './Cafeteria.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
);

ChartJS.defaults.color = '#6b7280';
ChartJS.defaults.font.family = 'Helvetica, Arial, sans-serif';

const TEXT_COLOR = '#6b7280';
const GRID_COLOR = 'rgba(0, 0, 0, 0.06)';

/**
 * Yemekhane Verileri — kaynak: yemekhane.html + yemekhane.js
 */
function Cafeteria() {
  const [selectedYear, setSelectedYear] = useState(DEFAULT_YEAR);

  const todayTotal = useMemo(() => getTodayTotal(), []);
  const kpis = useMemo(() => getCafeteriaKpis(selectedYear), [selectedYear]);
  const tableRows = useMemo(() => getMonthlyTableRows(selectedYear), [selectedYear]);

  const monthlyChartData = useMemo(
    () => ({
      labels: MONTHS_SHORT,
      datasets: [
        {
          label: 'Geçiş Sayısı',
          data: monthlyByYear[selectedYear] || [],
          borderColor: '#f59e0b',
          backgroundColor: 'rgba(245,158,11,0.15)',
          fill: true,
          tension: 0.35,
          pointRadius: 4,
          pointBackgroundColor: '#f59e0b',
          borderWidth: 2.5,
        },
      ],
    }),
    [selectedYear],
  );

  const monthlyChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label(ctx) {
              return ` ${ctx.parsed.y.toLocaleString('tr-TR')} geçiş`;
            },
          },
        },
      },
      scales: {
        x: {
          ticks: { color: TEXT_COLOR, font: { size: 11 } },
          grid: { display: false },
        },
        y: {
          beginAtZero: true,
          ticks: {
            color: TEXT_COLOR,
            callback(v) {
              return `${v / 1000}K`;
            },
          },
          grid: { color: GRID_COLOR },
        },
      },
    }),
    [],
  );

  const yearlyIncomeChartData = useMemo(
    () => ({
      labels: yearlyIncome.map((y) => String(y.year)),
      datasets: [
        {
          label: 'Gelir (₺)',
          data: yearlyIncome.map((y) => y.income),
          backgroundColor: yearlyIncome.map(
            (_, i) => INCOME_BAR_COLORS[i % INCOME_BAR_COLORS.length],
          ),
          borderRadius: 8,
          borderSkipped: false,
        },
      ],
    }),
    [],
  );

  const yearlyIncomeChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label(ctx) {
              return ` ${fmt(ctx.parsed.y)}`;
            },
          },
        },
      },
      scales: {
        x: {
          ticks: { color: TEXT_COLOR, font: { size: 12 } },
          grid: { display: false },
        },
        y: {
          beginAtZero: true,
          ticks: {
            color: TEXT_COLOR,
            callback(v) {
              return `${v / 1000000}M ₺`;
            },
          },
          grid: { color: GRID_COLOR },
        },
      },
    }),
    [],
  );

  const handleExport = () => {
    const rows = [
      ['Ay', 'Yıl', 'Toplam Geçiş', 'Ortalama Günlük', 'Tahmini Gelir (₺)'],
      ...tableRows.map((row) => [row.month, row.year, row.pass, row.avg, row.income]),
    ];
    const bom = '\uFEFF';
    const csv = rows.map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([bom + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `yemekhane-verileri-${selectedYear}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="cafeteria-module">
      <section className="kpi-grid" aria-label="Yemekhane özetleri">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Günlük Geçiş Sayısı</span>
            <div className="kpi-icon icon-amber">
              <i className="fa-solid fa-right-left" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmtNum(todayTotal)}</h3>
            <div className="kpi-subtext">
              <span>Bugünkü toplam geçiş</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Bu Ay Toplam Geçiş</span>
            <div className="kpi-icon icon-indigo">
              <i className="fa-solid fa-calendar-day" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmtNum(kpis.monthPass)}</h3>
            <div className="kpi-subtext">
              <span>Seçili dönem</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Bu Yıl Gelir</span>
            <div className="kpi-icon icon-emerald">
              <i className="fa-solid fa-coins" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">
              {kpis.yearIncome != null ? fmt(kpis.yearIncome) : '—'}
            </h3>
            <div className="kpi-subtext">
              <span>{selectedYear} yılı</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Ortalama Günlük Geçiş</span>
            <div className="kpi-icon icon-cyan">
              <i className="fa-solid fa-chart-simple" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmtNum(kpis.avgDaily)}</h3>
            <div className="kpi-subtext">
              <span>Son 12 ay ortalaması</span>
            </div>
          </div>
        </div>
      </section>

      <div className="daily-pass-row">
        {dailyBreakdown.map((d) => {
          const pct = Math.round((d.count / todayTotal) * 100);
          return (
            <div
              key={d.label}
              className="daily-pass-card"
              style={{ '--pass-color': d.color }}
            >
              <div className="daily-pass-head">
                <span
                  className="daily-pass-ico"
                  style={{ background: `${d.color}22`, color: d.color }}
                >
                  <i className={`fa-solid ${d.icon}`} />
                </span>
                <div>
                  <h3 className="daily-pass-title">{d.label}</h3>
                  <p className="daily-pass-sub">Bugünkü geçiş</p>
                </div>
              </div>
              <p className="daily-pass-value">{fmtNum(d.count)}</p>
              <div className="daily-progress-wrap">
                <div className="daily-progress-label">
                  <span>Oran</span>
                  <span>%{pct}</span>
                </div>
                <div className="daily-progress-track">
                  <div
                    className="daily-progress-bar"
                    style={{ width: `${pct}%`, background: d.color }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="yemekhane-charts-row">
        <section className="section-card" aria-label="Aylara göre geçiş dağılımı">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-area icon-title" /> Geçişlerin Aylara Göre Dağılımı
              </h2>
              <p>Son 12 aydaki yemekhane geçiş sayıları</p>
            </div>
            <select
              className="form-control"
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              style={{ minWidth: '120px' }}
            >
              {AVAILABLE_YEARS.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
          <div className="chart-wrap chart-tall">
            <Line data={monthlyChartData} options={monthlyChartOptions} />
          </div>
        </section>

        <section className="section-card" aria-label="Yıllara göre gelir">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-column icon-title" /> Yıllara Göre Elde Edilen Gelir
              </h2>
              <p>Yemekhane hizmetlerinden elde edilen yıllık gelir</p>
            </div>
          </div>
          <div className="chart-wrap chart-tall">
            <Bar data={yearlyIncomeChartData} options={yearlyIncomeChartOptions} />
          </div>
        </section>
      </div>

      <section className="section-card" aria-label="Aylık geçiş tablosu">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-table-list icon-title" /> Aylık Geçiş &amp; Gelir Tablosu
            </h2>
            <p>Ay bazında geçiş sayısı ve tahmini gelir</p>
          </div>
          <button type="button" className="export-btn" onClick={handleExport}>
            <i className="fa-solid fa-file-excel" /> Excel
          </button>
        </div>
        <div className="yemekhane-table-wrap">
          <table className="yemekhane-table">
            <thead>
              <tr>
                <th>Ay</th>
                <th>Yıl</th>
                <th className="num">Toplam Geçiş</th>
                <th className="num">Ortalama Günlük</th>
                <th className="num">Tahmini Gelir</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="empty-row">
                    Kayıt yok.
                  </td>
                </tr>
              ) : (
                tableRows.map((row) => (
                  <tr key={`${row.year}-${row.monthIndex}`}>
                    <td>
                      <strong>{row.month}</strong>
                    </td>
                    <td>{row.year}</td>
                    <td className="num">{fmtNum(row.pass)}</td>
                    <td className="num">{fmtNum(row.avg)}</td>
                    <td className="num">{fmt(row.income)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Cafeteria;
