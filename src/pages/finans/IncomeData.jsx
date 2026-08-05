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
  CATEGORY_COLORS,
  DEFAULT_INCOME_YEAR,
  fmt,
  getIncomeKpis,
  getTableRows,
  getTypeCards,
  getYearData,
  INCOME_CATEGORIES,
  INCOME_YEARS,
} from '../../data/incomeData';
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
 * Gelir Verileri — kaynak: gelir.html + gelir.js
 */
function IncomeData() {
  const [selectedYear, setSelectedYear] = useState(DEFAULT_INCOME_YEAR);

  const yearData = useMemo(() => getYearData(selectedYear), [selectedYear]);
  const kpis = useMemo(() => getIncomeKpis(selectedYear), [selectedYear]);
  const typeCards = useMemo(() => getTypeCards(selectedYear), [selectedYear]);
  const tableRows = useMemo(() => getTableRows(selectedYear), [selectedYear]);

  const pieChartData = useMemo(
    () => ({
      labels: INCOME_CATEGORIES,
      datasets: [
        {
          data: INCOME_CATEGORIES.map((key) => yearData.categories[key]),
          backgroundColor: INCOME_CATEGORIES.map((key) => CATEGORY_COLORS[key]),
          borderWidth: 0,
          hoverOffset: 6,
        },
      ],
    }),
    [yearData],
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
            label(context) {
              return ` ${context.label}: ${fmt(context.raw)}`;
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
          label: 'Gelir',
          data: yearData.monthly,
          backgroundColor: 'rgba(16,185,129,0.75)',
          borderRadius: 6,
          borderSkipped: false,
        },
      ],
    }),
    [yearData],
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
            callback(value) {
              return `${value / 1000000}M`;
            },
          },
          grid: { color: GRID_COLOR },
        },
      },
    }),
    [],
  );

  const handleYearChange = (event) => {
    setSelectedYear(Number(event.target.value));
  };

  const handleExport = () => {
    const rows = [
      ['Kalem', 'Kategori', 'Tutar'],
      ...yearData.items.map((item) => [item.ad, item.kategori, item.tutar]),
    ];
    const bom = '\uFEFF';
    const csv = rows.map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([bom + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `gelir-verileri-${selectedYear}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="finance-module income-module">
      <div className="page-header-section page-header-section--actions">
        <select
          className="form-control year-select"
          aria-label="Yıl seç"
          value={selectedYear}
          onChange={handleYearChange}
        >
          {INCOME_YEARS.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      <section className="kpi-grid" aria-label="Gelir özetleri">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Gelir</span>
            <div className="kpi-icon icon-emerald">
              <i className="fa-solid fa-sack-dollar" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.toplam)}</h3>
            <div className="kpi-subtext">
              <span>{kpis.yearSub}</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Teşebbüs &amp; Mülkiyet</span>
            <div className="kpi-icon icon-indigo">
              <i className="fa-solid fa-building" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.tesebbus)}</h3>
            <div className="kpi-subtext">
              <span>Kira, işletme ve mülkiyet</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Bağış &amp; Yardımlar</span>
            <div className="kpi-icon icon-amber">
              <i className="fa-solid fa-hand-holding-heart" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.bagis)}</h3>
            <div className="kpi-subtext">
              <span>Bağış ve yardım gelirleri</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Diğer Gelirler</span>
            <div className="kpi-icon icon-cyan">
              <i className="fa-solid fa-ellipsis" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.diger)}</h3>
            <div className="kpi-subtext">
              <span>Çeşitli gelir kalemleri</span>
            </div>
          </div>
        </div>
      </section>

      <div className="finans-type-row">
        {typeCards.map((card) => (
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
                <i className="fa-solid fa-coins" />
              </span>
              <div>
                <h3 className="finans-type-title">{card.ad}</h3>
                <p className="finans-type-sub">%{card.pct} pay</p>
              </div>
            </div>
            <p className="finans-type-value">{fmt(card.tutar)}</p>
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
        <section className="section-card" aria-label="Gelir dağılımı">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-pie icon-title" /> Gelir Dağılımı
              </h2>
              <p>Ana gelir kalemlerine göre oranlar</p>
            </div>
          </div>
          <div className="chart-wrap">
            <Doughnut data={pieChartData} options={pieChartOptions} />
          </div>
        </section>

        <section className="section-card" aria-label="Aylık gelir">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-column icon-title" /> Aylık Gelir
              </h2>
              <p>Seçili yılda aylık toplam gelir</p>
            </div>
          </div>
          <div className="chart-wrap">
            <Bar data={barChartData} options={barChartOptions} />
          </div>
        </section>
      </div>

      <section className="section-card" aria-label="Gelir kalemleri tablosu">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-table-list icon-title" /> Gelir Kalemleri
            </h2>
            <p>Detaylı gelir kayıtları</p>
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
                <th>Kategori</th>
                <th className="num">Tutar</th>
                <th className="num">Pay</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row) => (
                <tr key={row.ad}>
                  <td>
                    <strong>{row.ad}</strong>
                  </td>
                  <td>
                    <span
                      className="finans-badge"
                      style={{ background: `${row.color}22`, color: row.color }}
                    >
                      {row.kategori}
                    </span>
                  </td>
                  <td className="num">{fmt(row.tutar)}</td>
                  <td className="num">%{row.pct}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default IncomeData;
