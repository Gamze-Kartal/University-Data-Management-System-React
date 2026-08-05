import { useMemo, useState } from 'react';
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
  AYLAR_KISA,
  buildExportRows,
  EXPENSE_YEARS,
  fmt,
  getExpenseKpis,
  getSummaryCards,
  getTableRows,
  getYearData,
} from '../../data/expenseData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import './Finance.css';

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
 * Gider Verileri — kaynak: gider.html + gider.js
 */
function ExpenseData() {
  const [selectedYear, setSelectedYear] = useState(2026);

  const yearData = useMemo(() => getYearData(selectedYear), [selectedYear]);
  const kpis = useMemo(() => getExpenseKpis(yearData), [yearData]);
  const summaryCards = useMemo(() => getSummaryCards(yearData), [yearData]);
  const tableRows = useMemo(() => getTableRows(yearData), [yearData]);

  const pieChartData = useMemo(
    () => ({
      labels: ['Harcama', 'Kalan Ödenek'],
      datasets: [
        {
          data: [kpis.harcama, kpis.kalan],
          backgroundColor: ['#f59e0b', '#10b981'],
          borderWidth: 0,
          hoverOffset: 6,
        },
      ],
    }),
    [kpis.harcama, kpis.kalan],
  );

  const pieChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '60%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { boxWidth: 12, padding: 12, color: TEXT_COLOR },
        },
        tooltip: {
          callbacks: {
            label(ctx) {
              return ` ${ctx.label}: ${fmt(ctx.raw)}`;
            },
          },
        },
      },
    }),
    [],
  );

  const barChartData = useMemo(
    () => ({
      labels: AYLAR_KISA,
      datasets: [
        {
          label: 'Harcama',
          data: yearData.monthly,
          backgroundColor: 'rgba(245,158,11,0.75)',
          borderRadius: 6,
          borderSkipped: false,
        },
      ],
    }),
    [yearData.monthly],
  );

  const barChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: {
          ticks: { color: TEXT_COLOR },
          grid: { display: false },
        },
        y: {
          beginAtZero: true,
          ticks: {
            color: TEXT_COLOR,
            callback: (v) => `${v / 1000000}M`,
          },
          grid: { color: GRID_COLOR },
        },
      },
    }),
    [],
  );

  function handleYearChange(e) {
    setSelectedYear(Number(e.target.value));
  }

  function handleExport() {
    const rows = buildExportRows(yearData);
    const bom = '\uFEFF';
    const csv = rows.map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([bom + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `gider-verileri-${selectedYear}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="finance-module expense-module">
      <div className="page-header-section page-header-section--actions">
        <select
          className="form-control year-select"
          aria-label="Yıl seç"
          value={selectedYear}
          onChange={handleYearChange}
        >
          {EXPENSE_YEARS.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      <section className="kpi-grid" aria-label="Gider özetleri">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Ödenek</span>
            <div className="kpi-icon icon-indigo">
              <i className="fa-solid fa-wallet" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.odenek)}</h3>
            <div className="kpi-subtext">
              <span>Yıllık tahsis edilen ödenek</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Harcama</span>
            <div className="kpi-icon icon-amber">
              <i className="fa-solid fa-arrow-trend-down" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.harcama)}</h3>
            <div className="kpi-subtext">
              <span>Gerçekleşen harcama</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Kalan Ödenek</span>
            <div className="kpi-icon icon-emerald">
              <i className="fa-solid fa-piggy-bank" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.kalan)}</h3>
            <div className="kpi-subtext">
              <span>{selectedYear} yılı bakiyesi</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Harcama Oranı</span>
            <div className="kpi-icon icon-cyan">
              <i className="fa-solid fa-percent" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">%{kpis.oran}</h3>
            <div className="kpi-subtext">
              <span>Ödenek kullanım oranı</span>
            </div>
          </div>
        </div>
      </section>

      <div className="finans-type-row">
        {summaryCards.map((card) => (
          <div
            key={card.ad}
            className="finans-type-card"
            style={{ '--fn-color': card.color }}
          >
            <div className="finans-type-head">
              <span
                className="finans-type-ico"
                style={{ background: `${card.color}22`, color: card.color }}
              >
                <i className="fa-solid fa-wallet" />
              </span>
              <div>
                <h3 className="finans-type-title">{card.ad}</h3>
                <p className="finans-type-sub">%{card.pct}</p>
              </div>
            </div>
            <p className="finans-type-value">{fmt(card.val)}</p>
            <div className="finans-progress-track">
              <div
                className="finans-progress-bar"
                style={{ width: `${card.pct}%`, background: card.color }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="finans-charts-row">
        <section className="section-card">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-pie icon-title" /> Ödenek Kullanımı
              </h2>
              <p>Harcama ve kalan ödenek oranı</p>
            </div>
          </div>
          <div className="chart-wrap">
            <Doughnut data={pieChartData} options={pieChartOptions} />
          </div>
        </section>

        <section className="section-card">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-column icon-title" /> Aylık Harcama
              </h2>
              <p>Seçili yılda aylık gerçekleşen harcama</p>
            </div>
          </div>
          <div className="chart-wrap">
            <Bar data={barChartData} options={barChartOptions} />
          </div>
        </section>
      </div>

      <section className="section-card">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-table-list icon-title" /> Gider Kalemleri
            </h2>
            <p>Ödenek, harcama ve kalan tutarlar</p>
          </div>
          <button type="button" className="export-btn" onClick={handleExport}>
            <i className="fa-solid fa-file-excel" /> Excel
          </button>
        </div>
        <div className="finans-table-wrap">
          <table className="finans-table">
            <thead>
              <tr>
                <th>Kalem</th>
                <th className="num">Ödenek</th>
                <th className="num">Harcama</th>
                <th className="num">Kalan</th>
                <th className="num">Oran</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row) => (
                <tr key={row.ad}>
                  <td>
                    <strong>{row.ad}</strong>
                  </td>
                  <td className="num">{fmt(row.odenek)}</td>
                  <td className="num">{fmt(row.harcama)}</td>
                  <td className="num">{fmt(row.kalan)}</td>
                  <td className="num">%{row.oran}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default ExpenseData;
