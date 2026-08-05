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
  EVENT_YEARS,
  TUR_COLORS,
  countBy,
  filterEvents,
  formatDate,
  getEventKpis,
  getEventTypeCards,
  getEvents,
  getFilterOptions,
  getMonthlyCounts,
} from '../../data/eventsData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import './Events.css';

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
 * Etkinlik Verileri — kaynak: etkinlik.html + etkinlik.js
 */
function Events() {
  const [selectedYear, setSelectedYear] = useState(2026);
  const [filterTur, setFilterTur] = useState('');
  const [filterYer, setFilterYer] = useState('');
  const [draftFilterTur, setDraftFilterTur] = useState('');
  const [draftFilterYer, setDraftFilterYer] = useState('');

  const events = useMemo(() => getEvents(selectedYear), [selectedYear]);
  const kpis = useMemo(() => getEventKpis(events), [events]);
  const typeCards = useMemo(() => getEventTypeCards(events), [events]);
  const filterOptions = useMemo(() => getFilterOptions(events), [events]);

  const filteredList = useMemo(
    () =>
      filterEvents(events, filterTur, filterYer)
        .slice()
        .sort((a, b) => a.tarih.localeCompare(b.tarih)),
    [events, filterTur, filterYer],
  );

  const turChartData = useMemo(() => {
    const byTur = countBy(events, 'tur');
    const labels = Object.keys(byTur);
    return {
      labels,
      datasets: [
        {
          data: labels.map((l) => byTur[l]),
          backgroundColor: labels.map((l) => TUR_COLORS[l] || '#6366f1'),
          borderWidth: 0,
          hoverOffset: 6,
        },
      ],
    };
  }, [events]);

  const turChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '62%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { boxWidth: 12, padding: 12, color: TEXT_COLOR },
        },
      },
    }),
    [],
  );

  const yerChartData = useMemo(() => {
    const byYer = countBy(events, 'yer');
    const labels = Object.keys(byYer);
    return {
      labels,
      datasets: [
        {
          label: 'Etkinlik sayısı',
          data: labels.map((l) => byYer[l]),
          backgroundColor: 'rgba(6,182,212,0.75)',
          borderRadius: 8,
          borderSkipped: false,
        },
      ],
    };
  }, [events]);

  const yerChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: {
          ticks: {
            color: TEXT_COLOR,
            font: { size: 10 },
            maxRotation: 35,
            minRotation: 0,
          },
          grid: { display: false },
        },
        y: {
          beginAtZero: true,
          ticks: { color: TEXT_COLOR, stepSize: 1 },
          grid: { color: GRID_COLOR },
        },
      },
    }),
    [],
  );

  const aylikChartData = useMemo(() => {
    const counts = getMonthlyCounts(events);
    return {
      labels: AYLAR_KISA,
      datasets: [
        {
          label: 'Etkinlik',
          data: counts,
          backgroundColor: 'rgba(99,102,241,0.75)',
          borderRadius: 8,
          borderSkipped: false,
        },
      ],
    };
  }, [events]);

  const aylikChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: {
          ticks: { color: TEXT_COLOR, font: { size: 11 } },
          grid: { display: false },
        },
        y: {
          beginAtZero: true,
          ticks: { color: TEXT_COLOR, stepSize: 1 },
          grid: { color: GRID_COLOR },
        },
      },
    }),
    [],
  );

  function handleYearChange(e) {
    setSelectedYear(Number(e.target.value));
    setFilterTur('');
    setFilterYer('');
    setDraftFilterTur('');
    setDraftFilterYer('');
  }

  function applyFilter() {
    setFilterTur(draftFilterTur);
    setFilterYer(draftFilterYer);
  }

  function clearFilter() {
    setDraftFilterTur('');
    setDraftFilterYer('');
    setFilterTur('');
    setFilterYer('');
  }

  function handleExport() {
    const list = filterEvents(events, filterTur, filterYer);
    const rows = [
      ['Etkinlik Adı', 'Tür', 'Yer', 'Tarih', 'Katılımcı'],
      ...list.map((e) => [e.ad, e.tur, e.yer, formatDate(e.tarih), e.katilimci]),
    ];
    const bom = '\uFEFF';
    const csv = rows.map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([bom + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `etkinlik-verileri-${selectedYear}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="events-module">
      <div className="page-header-section page-header-section--actions">
        <select
          className="form-control year-select"
          aria-label="Yıl seç"
          value={selectedYear}
          onChange={handleYearChange}
        >
          {EVENT_YEARS.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      <section className="kpi-grid" aria-label="Etkinlik özetleri">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Etkinlik</span>
            <div className="kpi-icon icon-indigo">
              <i className="fa-solid fa-calendar-check" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{kpis.toplam.toLocaleString('tr-TR')}</h3>
            <div className="kpi-subtext">
              <span>{selectedYear} yılı</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Etkinlik Türü</span>
            <div className="kpi-icon icon-amber">
              <i className="fa-solid fa-tags" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{String(kpis.turSayisi)}</h3>
            <div className="kpi-subtext">
              <span>Farklı etkinlik kategorisi</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Etkinlik Yeri</span>
            <div className="kpi-icon icon-cyan">
              <i className="fa-solid fa-location-dot" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{String(kpis.yerSayisi)}</h3>
            <div className="kpi-subtext">
              <span>Kullanılan mekan sayısı</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Katılımcı</span>
            <div className="kpi-icon icon-emerald">
              <i className="fa-solid fa-users" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{kpis.katilimci.toLocaleString('tr-TR')}</h3>
            <div className="kpi-subtext">
              <span>Yıllık katılımcı toplamı</span>
            </div>
          </div>
        </div>
      </section>

      <div className="etkinlik-type-row">
        {typeCards.map((card) => (
          <div
            key={card.tur}
            className="etkinlik-type-card"
            style={{ '--et-color': card.color }}
          >
            <div className="etkinlik-type-head">
              <span
                className="etkinlik-type-ico"
                style={{ background: `${card.color}22`, color: card.color }}
              >
                <i className="fa-solid fa-tag" />
              </span>
              <div>
                <h3 className="etkinlik-type-title">{card.tur}</h3>
                <p className="etkinlik-type-sub">%{card.pct} pay</p>
              </div>
            </div>
            <p className="etkinlik-type-value">{card.n} etkinlik</p>
            <div className="etkinlik-progress-track">
              <div
                className="etkinlik-progress-bar"
                style={{ width: `${card.pct}%`, background: card.color }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="etkinlik-charts-row">
        <section className="section-card" aria-label="Etkinlik türleri grafiği">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-pie icon-title" /> Etkinlik
                Türleri
              </h2>
              <p>Türlere göre etkinlik dağılımı</p>
            </div>
          </div>
          <div className="chart-wrap">
            <Doughnut data={turChartData} options={turChartOptions} />
          </div>
        </section>

        <section className="section-card" aria-label="Etkinlik yerleri grafiği">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-map-location-dot icon-title" /> Etkinlik
                Yerleri
              </h2>
              <p>Mekanlara göre etkinlik sayısı</p>
            </div>
          </div>
          <div className="chart-wrap">
            <Bar data={yerChartData} options={yerChartOptions} />
          </div>
        </section>
      </div>

      <section className="section-card" aria-label="Aylık etkinlik grafiği">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-chart-column icon-title" /> Aylara Göre
              Etkinlik
            </h2>
            <p>Seçili yılda aylık etkinlik sayısı</p>
          </div>
        </div>
        <div className="chart-wrap chart-wide">
          <Bar data={aylikChartData} options={aylikChartOptions} />
        </div>
      </section>

      <section className="section-card" aria-label="Etkinlik listesi">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-table-list icon-title" /> Etkinlik Listesi
            </h2>
            <p>Seçili yıla ait etkinlik kayıtları</p>
          </div>
          <button type="button" className="export-btn" onClick={handleExport}>
            <i className="fa-solid fa-file-excel" /> Excel
          </button>
        </div>

        <div className="etkinlik-filter-panel">
          <div className="filter-field">
            <label htmlFor="filterTur">Tür</label>
            <select
              className="form-control"
              id="filterTur"
              value={draftFilterTur}
              onChange={(e) => setDraftFilterTur(e.target.value)}
            >
              <option value="">Tüm türler</option>
              {filterOptions.turler.map((tur) => (
                <option key={tur} value={tur}>
                  {tur}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-field">
            <label htmlFor="filterYer">Yer</label>
            <select
              className="form-control"
              id="filterYer"
              value={draftFilterYer}
              onChange={(e) => setDraftFilterYer(e.target.value)}
            >
              <option value="">Tüm yerler</option>
              {filterOptions.yerler.map((yer) => (
                <option key={yer} value={yer}>
                  {yer}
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

        <div className="etkinlik-table-wrap">
          <table className="etkinlik-table">
            <thead>
              <tr>
                <th>Etkinlik Adı</th>
                <th>Tür</th>
                <th>Yer</th>
                <th>Tarih</th>
                <th className="num">Katılımcı</th>
              </tr>
            </thead>
            <tbody>
              {!filteredList.length ? (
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
                filteredList.map((event) => {
                  const color = TUR_COLORS[event.tur] || '#6366f1';
                  return (
                    <tr key={`${event.ad}-${event.tarih}`}>
                      <td>
                        <strong>{event.ad}</strong>
                      </td>
                      <td>
                        <span
                          className="etkinlik-badge"
                          style={{ background: `${color}22`, color }}
                        >
                          {event.tur}
                        </span>
                      </td>
                      <td>{event.yer}</td>
                      <td>{formatDate(event.tarih)}</td>
                      <td className="num">
                        {event.katilimci.toLocaleString('tr-TR')}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Events;
