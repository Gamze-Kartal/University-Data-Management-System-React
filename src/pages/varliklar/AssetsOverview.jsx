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
  filterLaboratories,
  fmt,
  fmtM2,
  getAssetKpis,
  getFacultyOptions,
  getMetrekareTotal,
  getTasinmazByTur,
  kampusAlan,
  metrekareKullanim,
  tasinmazlar,
  TUR_COLORS,
} from '../../data/assetsData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import './Assets.css';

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
 * Varlıklar — kaynak: varliklar.html + varliklar.js
 */
function AssetsOverview() {
  const [facultyDraft, setFacultyDraft] = useState('');
  const [facultyFilter, setFacultyFilter] = useState('');

  const kpis = useMemo(() => getAssetKpis(), []);
  const byTur = useMemo(() => getTasinmazByTur(), []);
  const facultyOptions = useMemo(() => getFacultyOptions(), []);
  const filteredLabs = useMemo(
    () => filterLaboratories(facultyFilter),
    [facultyFilter],
  );
  const totalM2 = useMemo(() => getMetrekareTotal(), []);

  const alanPieData = useMemo(
    () => ({
      labels: ['Kapalı Alan', 'Açık Alan'],
      datasets: [
        {
          data: [kpis.toplamKapali, kpis.toplamAcik],
          backgroundColor: ['#f59e0b', '#10b981'],
          borderWidth: 0,
          hoverOffset: 6,
        },
      ],
    }),
    [kpis],
  );

  const alanPieOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '60%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { boxWidth: 12, padding: 14, color: TEXT_COLOR },
        },
        tooltip: {
          callbacks: {
            label(ctx) {
              return ` ${ctx.label}: ${Number(ctx.raw).toLocaleString('tr-TR')} m²`;
            },
          },
        },
      },
    }),
    [],
  );

  const kampusBarData = useMemo(
    () => ({
      labels: kampusAlan.map((item) => item.kampus),
      datasets: [
        {
          label: 'Kapalı (m²)',
          data: kampusAlan.map((item) => item.kapali),
          backgroundColor: 'rgba(245,158,11,0.8)',
          borderRadius: 6,
          borderSkipped: false,
        },
        {
          label: 'Açık (m²)',
          data: kampusAlan.map((item) => item.acik),
          backgroundColor: 'rgba(16,185,129,0.8)',
          borderRadius: 6,
          borderSkipped: false,
        },
      ],
    }),
    [],
  );

  const kampusBarOptions = useMemo(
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
        x: { ticks: { color: TEXT_COLOR }, grid: { display: false } },
        y: {
          beginAtZero: true,
          ticks: {
            color: TEXT_COLOR,
            callback(value) {
              return `${value / 1000}K`;
            },
          },
          grid: { color: GRID_COLOR },
        },
      },
    }),
    [],
  );

  const metrekareBarData = useMemo(
    () => ({
      labels: metrekareKullanim.map((item) => item.ad),
      datasets: [
        {
          label: 'Alan (m²)',
          data: metrekareKullanim.map((item) => item.m2),
          backgroundColor: metrekareKullanim.map((item) => item.color),
          borderRadius: 8,
          borderSkipped: false,
        },
      ],
    }),
    [],
  );

  const metrekareBarOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: {
          ticks: { color: TEXT_COLOR, font: { size: 11 }, maxRotation: 30 },
          grid: { display: false },
        },
        y: {
          beginAtZero: true,
          ticks: {
            color: TEXT_COLOR,
            callback(value) {
              return `${value / 1000}K`;
            },
          },
          grid: { color: GRID_COLOR },
        },
      },
    }),
    [],
  );

  const handleExportLabs = () => {
    const rows = [
      ['Laboratuvar Adı', 'Fakülte', 'Kapasite', 'Alan (m²)', 'Durum'],
      ...filteredLabs.map((lab) => [
        lab.ad,
        lab.fakulte,
        lab.kapasite,
        lab.alan,
        lab.durum,
      ]),
    ];
    const bom = '\uFEFF';
    const csv = rows.map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([bom + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'laboratuvar-verileri.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="assets-module">
      <section className="kpi-grid" aria-label="Varlık özetleri">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Taşınmaz Sayısı</span>
            <div className="kpi-icon icon-indigo">
              <i className="fa-solid fa-house-chimney" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{kpis.tasinmazSayisi}</h3>
            <div className="kpi-subtext">
              <span>Kayıtlı taşınmaz varlık</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Kapalı Alan</span>
            <div className="kpi-icon icon-amber">
              <i className="fa-solid fa-door-closed" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmtM2(kpis.toplamKapali)}</h3>
            <div className="kpi-subtext">
              <span>Toplam kapalı alan</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Açık Alan</span>
            <div className="kpi-icon icon-emerald">
              <i className="fa-solid fa-tree" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmtM2(kpis.toplamAcik)}</h3>
            <div className="kpi-subtext">
              <span>Toplam açık alan</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Laboratuvar</span>
            <div className="kpi-icon icon-cyan">
              <i className="fa-solid fa-flask" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{kpis.aktifLab}</h3>
            <div className="kpi-subtext">
              <span>Aktif laboratuvar</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-card" id="tasinmaz" aria-label="Taşınmaz verileri">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-house-chimney icon-title" /> Taşınmaz
              Verileri
            </h2>
            <p>Kampüs taşınmaz varlıkları ve kullanım durumları</p>
          </div>
        </div>
        <div className="varlik-summary-row">
          {Object.entries(byTur).map(([tur, count]) => {
            const color = TUR_COLORS[tur] || '#6366f1';
            return (
              <div
                key={tur}
                className="varlik-mini-card"
                style={{ '--v-color': color }}
              >
                <span className="varlik-mini-label">{tur}</span>
                <span className="varlik-mini-value">{count}</span>
              </div>
            );
          })}
        </div>
        <div className="varlik-table-wrap">
          <table className="varlik-table">
            <thead>
              <tr>
                <th>Taşınmaz Adı</th>
                <th>Tür</th>
                <th>Kampüs</th>
                <th className="num">Alan (m²)</th>
                <th>Durum</th>
              </tr>
            </thead>
            <tbody>
              {tasinmazlar.map((item) => {
                const color = TUR_COLORS[item.tur] || '#6366f1';
                return (
                  <tr key={item.ad}>
                    <td>
                      <strong>{item.ad}</strong>
                    </td>
                    <td>
                      <span
                        className="varlik-badge"
                        style={{
                          background: `${color}22`,
                          color,
                        }}
                      >
                        {item.tur}
                      </span>
                    </td>
                    <td>{item.kampus}</td>
                    <td className="num">{fmt(item.alan)}</td>
                    <td>
                      <span
                        className={`varlik-status ${
                          item.durum === 'Aktif' ? 'is-active' : 'is-maint'
                        }`}
                      >
                        {item.durum}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-card" id="kapali-acik" aria-label="Kapalı açık alan">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-border-all icon-title" /> Kapalı-Açık
              Alan
            </h2>
            <p>Kampüslere göre kapalı ve açık alan dağılımı</p>
          </div>
        </div>
        <div className="varlik-charts-row">
          <div className="chart-wrap">
            <Doughnut data={alanPieData} options={alanPieOptions} />
          </div>
          <div className="chart-wrap">
            <Bar data={kampusBarData} options={kampusBarOptions} />
          </div>
        </div>
      </section>

      <section className="section-card" id="metrekare" aria-label="Metrekare verileri">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-ruler-combined icon-title" /> Metrekare
              Verileri
            </h2>
            <p>Kullanım amacına göre alan dağılımı</p>
          </div>
        </div>
        <div className="varlik-type-row">
          {metrekareKullanim.map((item) => {
            const pct = Math.round((item.m2 / totalM2) * 100);
            return (
              <div
                key={item.ad}
                className="varlik-type-card"
                style={{ '--v-color': item.color }}
              >
                <div className="varlik-type-head">
                  <span
                    className="varlik-type-ico"
                    style={{
                      background: `${item.color}22`,
                      color: item.color,
                    }}
                  >
                    <i className="fa-solid fa-ruler-combined" />
                  </span>
                  <div>
                    <h3 className="varlik-type-title">{item.ad}</h3>
                    <p className="varlik-type-sub">{pct}% pay</p>
                  </div>
                </div>
                <p className="varlik-type-value">{fmtM2(item.m2)}</p>
                <div className="varlik-progress-track">
                  <div
                    className="varlik-progress-bar"
                    style={{ width: `${pct}%`, background: item.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <div className="chart-wrap chart-wide">
          <Bar data={metrekareBarData} options={metrekareBarOptions} />
        </div>
      </section>

      <section
        className="section-card"
        id="laboratuvar"
        aria-label="Laboratuvar verileri"
      >
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-flask icon-title" /> Laboratuvar
              Verileri
            </h2>
            <p>Fakülte ve bölüm laboratuvarları</p>
          </div>
          <button type="button" className="export-btn" onClick={handleExportLabs}>
            <i className="fa-solid fa-file-excel" /> Excel
          </button>
        </div>
        <div className="varlik-filter-panel">
          <div className="filter-field">
            <label htmlFor="filterFakulte">Fakülte</label>
            <select
              className="form-control"
              id="filterFakulte"
              value={facultyDraft}
              onChange={(event) => setFacultyDraft(event.target.value)}
            >
              <option value="">Tüm fakülteler</option>
              {facultyOptions.map((faculty) => (
                <option key={faculty} value={faculty}>
                  {faculty}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-actions">
            <button
              type="button"
              className="filter-apply-btn"
              onClick={() => setFacultyFilter(facultyDraft)}
            >
              Tamam
            </button>
            <button
              type="button"
              className="filter-clear-btn"
              onClick={() => {
                setFacultyDraft('');
                setFacultyFilter('');
              }}
            >
              Temizle
            </button>
          </div>
        </div>
        <div className="varlik-table-wrap">
          <table className="varlik-table">
            <thead>
              <tr>
                <th>Laboratuvar Adı</th>
                <th>Fakülte</th>
                <th className="num">Kapasite</th>
                <th className="num">Alan (m²)</th>
                <th>Durum</th>
              </tr>
            </thead>
            <tbody>
              {filteredLabs.length === 0 ? (
                <tr className="empty-row">
                  <td colSpan={5}>Kayıt bulunamadı.</td>
                </tr>
              ) : (
                filteredLabs.map((lab) => (
                  <tr key={`${lab.ad}-${lab.fakulte}`}>
                    <td>
                      <strong>{lab.ad}</strong>
                    </td>
                    <td>{lab.fakulte}</td>
                    <td className="num">{lab.kapasite}</td>
                    <td className="num">{fmt(lab.alan)}</td>
                    <td>
                      <span
                        className={`varlik-status ${
                          lab.durum === 'Aktif' ? 'is-active' : 'is-maint'
                        }`}
                      >
                        {lab.durum}
                      </span>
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

export default AssetsOverview;
