import { useMemo, useState } from 'react';
import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import {
  AYLAR,
  AYLAR_KISA,
  CONSUMPTION_YEARS,
  fmtCurrency,
  getConsumptionKpis,
  getTableIndices,
  getTypeCards,
  getYearData,
  monthCost,
} from '../../data/consumptionData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import './Consumption.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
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
 * Tüketim Verileri — kaynak: tuketim.html + tuketim.js
 */
function Consumption() {
  const [selectedYear, setSelectedYear] = useState(2026);
  const [filteredMonth, setFilteredMonth] = useState(null);
  const [draftFilterAy, setDraftFilterAy] = useState('');

  const yearData = useMemo(() => getYearData(selectedYear), [selectedYear]);
  const kpis = useMemo(() => getConsumptionKpis(yearData), [yearData]);
  const typeCards = useMemo(() => getTypeCards(yearData), [yearData]);
  const tableIndices = useMemo(
    () => getTableIndices(yearData, filteredMonth),
    [yearData, filteredMonth],
  );

  const monthlyChartData = useMemo(
    () => ({
      labels: AYLAR_KISA,
      datasets: [
        {
          label: 'Elektrik (kWh)',
          data: yearData.elektrik,
          borderColor: '#f59e0b',
          backgroundColor: 'rgba(245,158,11,0.12)',
          fill: true,
          tension: 0.35,
          pointRadius: 3,
          borderWidth: 2.5,
          yAxisID: 'y',
        },
        {
          label: 'Su (m³)',
          data: yearData.su,
          borderColor: '#06b6d4',
          backgroundColor: 'rgba(6,182,212,0.08)',
          fill: true,
          tension: 0.35,
          pointRadius: 3,
          borderWidth: 2.5,
          yAxisID: 'y1',
        },
        {
          label: 'Doğalgaz (m³)',
          data: yearData.gaz,
          borderColor: '#6366f1',
          backgroundColor: 'rgba(99,102,241,0.08)',
          fill: true,
          tension: 0.35,
          pointRadius: 3,
          borderWidth: 2.5,
          yAxisID: 'y1',
        },
      ],
    }),
    [yearData],
  );

  const monthlyChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          position: 'top',
          labels: { boxWidth: 12, padding: 14, color: TEXT_COLOR },
        },
      },
      scales: {
        x: {
          ticks: { color: TEXT_COLOR, font: { size: 11 } },
          grid: { display: false },
        },
        y: {
          type: 'linear',
          position: 'left',
          beginAtZero: true,
          ticks: {
            color: TEXT_COLOR,
            callback: (v) => `${v / 1000}K`,
          },
          grid: { color: GRID_COLOR },
          title: {
            display: true,
            text: 'Elektrik (kWh)',
            color: TEXT_COLOR,
            font: { size: 11 },
          },
        },
        y1: {
          type: 'linear',
          position: 'right',
          beginAtZero: true,
          grid: { drawOnChartArea: false },
          ticks: { color: TEXT_COLOR },
          title: {
            display: true,
            text: 'Su / Gaz (m³)',
            color: TEXT_COLOR,
            font: { size: 11 },
          },
        },
      },
    }),
    [],
  );

  function handleYearChange(e) {
    setSelectedYear(Number(e.target.value));
    setFilteredMonth(null);
    setDraftFilterAy('');
  }

  function applyFilter() {
    setFilteredMonth(draftFilterAy === '' ? null : Number(draftFilterAy));
  }

  function clearFilter() {
    setDraftFilterAy('');
    setFilteredMonth(null);
  }

  function handleExport() {
    const indices = getTableIndices(yearData, filteredMonth);
    const rows = [
      ['Ay', 'Elektrik (kWh)', 'Su (m³)', 'Doğalgaz (m³)', 'Tahmini Maliyet (₺)'],
      ...indices.map((i) => [
        AYLAR[i],
        yearData.elektrik[i],
        yearData.su[i],
        yearData.gaz[i],
        Math.round(monthCost(i, yearData)),
      ]),
    ];
    const bom = '\uFEFF';
    const csv = rows.map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([bom + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tuketim-verileri-${selectedYear}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="consumption-module">
      <div className="page-header-section page-header-section--actions">
        <select
          className="form-control year-select"
          aria-label="Yıl seç"
          value={selectedYear}
          onChange={handleYearChange}
        >
          {CONSUMPTION_YEARS.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      <section className="kpi-grid" aria-label="Tüketim özetleri">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Elektrik Tüketimi</span>
            <div className="kpi-icon icon-amber">
              <i className="fa-solid fa-bolt" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">
              {kpis.elektrik.toLocaleString('tr-TR')} kWh
            </h3>
            <div className="kpi-subtext">
              <span>{selectedYear} yılı toplamı</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Su Tüketimi</span>
            <div className="kpi-icon icon-cyan">
              <i className="fa-solid fa-droplet" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">
              {kpis.su.toLocaleString('tr-TR')} m³
            </h3>
            <div className="kpi-subtext">
              <span>{selectedYear} yılı toplamı</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Doğalgaz Tüketimi</span>
            <div className="kpi-icon icon-indigo">
              <i className="fa-solid fa-fire-flame-simple" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">
              {kpis.gaz.toLocaleString('tr-TR')} m³
            </h3>
            <div className="kpi-subtext">
              <span>{selectedYear} yılı toplamı</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Tahmini Maliyet</span>
            <div className="kpi-icon icon-emerald">
              <i className="fa-solid fa-coins" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmtCurrency(Math.round(kpis.maliyet))}</h3>
            <div className="kpi-subtext">
              <span>Yıllık tahmini gider</span>
            </div>
          </div>
        </div>
      </section>

      <div className="tuketim-type-row">
        {typeCards.map((card) => (
          <div
            key={card.label}
            className="tuketim-type-card"
            style={{ '--tk-color': card.color }}
          >
            <div className="tuketim-type-head">
              <span
                className="tuketim-type-ico"
                style={{ background: `${card.color}22`, color: card.color }}
              >
                <i className={`fa-solid ${card.icon}`} />
              </span>
              <div>
                <h3 className="tuketim-type-title">{card.label}</h3>
                <p className="tuketim-type-sub">{card.sub}</p>
              </div>
            </div>
            <p className="tuketim-type-value">{card.value}</p>
            <div className="tuketim-progress-track">
              <div
                className="tuketim-progress-bar"
                style={{ width: `${card.pct}%`, background: card.color }}
              />
            </div>
          </div>
        ))}
      </div>

      <section className="section-card" aria-label="Aylık tüketim grafiği">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-chart-line icon-title" /> Aylara Göre
              Tüketim
            </h2>
            <p>Elektrik, su ve doğalgazın aylık karşılaştırması</p>
          </div>
        </div>
        <div className="chart-wrap chart-wide">
          <Line data={monthlyChartData} options={monthlyChartOptions} />
        </div>
      </section>

      <section className="section-card" aria-label="Aylık tüketim tablosu">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-table-list icon-title" /> Aylık Tüketim
              Tablosu
            </h2>
            <p>Seçili yıla ait aylık elektrik, su ve doğalgaz değerleri</p>
          </div>
          <button type="button" className="export-btn" onClick={handleExport}>
            <i className="fa-solid fa-file-excel" /> Excel
          </button>
        </div>

        <div className="tuketim-filter-panel">
          <div className="filter-field">
            <label htmlFor="filterAy">Ay</label>
            <select
              className="form-control"
              id="filterAy"
              value={draftFilterAy}
              onChange={(e) => setDraftFilterAy(e.target.value)}
            >
              <option value="">Tüm aylar</option>
              {AYLAR.map((ay, i) => (
                <option key={ay} value={String(i)}>
                  {ay}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-actions">
            <button type="button" className="filter-apply-btn" onClick={applyFilter}>
              Tamam
            </button>
            <button type="button" className="filter-clear-btn" onClick={clearFilter}>
              Temizle
            </button>
          </div>
        </div>

        <div className="tuketim-table-wrap">
          <table className="tuketim-table">
            <thead>
              <tr>
                <th>Ay</th>
                <th className="num">Elektrik (kWh)</th>
                <th className="num">Su (m³)</th>
                <th className="num">Doğalgaz (m³)</th>
                <th className="num">Tahmini Maliyet</th>
              </tr>
            </thead>
            <tbody>
              {!tableIndices.length ? (
                <tr>
                  <td
                    colSpan={5}
                    style={{
                      textAlign: 'center',
                      padding: '28px',
                      color: 'var(--text-muted)',
                    }}
                  >
                    Kayıt bulunamadı.
                  </td>
                </tr>
              ) : (
                tableIndices.map((i) => (
                  <tr key={i}>
                    <td>
                      <strong>{AYLAR[i]}</strong>
                    </td>
                    <td className="num">
                      {yearData.elektrik[i].toLocaleString('tr-TR')}
                    </td>
                    <td className="num">
                      {yearData.su[i].toLocaleString('tr-TR')}
                    </td>
                    <td className="num">
                      {yearData.gaz[i].toLocaleString('tr-TR')}
                    </td>
                    <td className="num">
                      {fmtCurrency(Math.round(monthCost(i, yearData)))}
                    </td>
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

export default Consumption;
