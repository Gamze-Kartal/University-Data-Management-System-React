import { useMemo, useState } from 'react';
import {
  ArcElement,
  Chart as ChartJS,
  Legend,
  Tooltip,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import {
  CAMPUS_PALETTE,
  filterDormitories,
  fmt,
  getDormitoryKpis,
  getKampusMap,
  getKampusOptions,
  getOccupancyPct,
  pctClass,
  yurtlar,
} from '../../data/dormitoriesData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import './Dormitories.css';

ChartJS.register(ArcElement, Tooltip, Legend);

ChartJS.defaults.color = '#6b7280';
ChartJS.defaults.font.family = 'Helvetica, Arial, sans-serif';

function Dormitories() {
  const [activeKampus, setActiveKampus] = useState('');

  const kpis = useMemo(() => getDormitoryKpis(), []);
  const kampusMap = useMemo(() => getKampusMap(), []);
  const kampusOptions = useMemo(() => getKampusOptions(), []);

  const kampusLabels = useMemo(() => Object.keys(kampusMap), [kampusMap]);
  const kampusDolu = useMemo(
    () => kampusLabels.map((k) => kampusMap[k].dolu),
    [kampusLabels, kampusMap],
  );
  const kampusPct = useMemo(
    () =>
      kampusLabels.map((k) =>
        Math.round((kampusMap[k].dolu / kampusMap[k].kapasite) * 100),
      ),
    [kampusLabels, kampusMap],
  );

  const filteredRows = useMemo(
    () => filterDormitories(yurtlar, activeKampus),
    [activeKampus],
  );

  const donutChartData = useMemo(
    () => ({
      labels: kampusLabels,
      datasets: [
        {
          data: kampusDolu,
          backgroundColor: CAMPUS_PALETTE.slice(0, kampusLabels.length).map(
            (c) => `${c}cc`,
          ),
          borderWidth: 0,
          hoverOffset: 8,
        },
      ],
    }),
    [kampusLabels, kampusDolu],
  );

  const donutChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '70%',
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label(ctx) {
              const k = kampusLabels[ctx.dataIndex];
              const pct = kampusPct[ctx.dataIndex];
              return ` ${k}: ${ctx.parsed.toLocaleString('tr-TR')} dolu — %${pct}`;
            },
          },
        },
      },
    }),
    [kampusLabels, kampusPct],
  );

  function handleExport() {
    const rows = [
      ['Yurt Adı', 'Kampüs', 'Kapasite', 'Dolu', 'Boş', 'Doluluk %'],
      ...yurtlar.map((y) => {
        const bos = y.kapasite - y.dolu;
        const pct = getOccupancyPct(y);
        return [y.ad, y.kampus, y.kapasite, y.dolu, bos, `${pct}%`];
      }),
    ];
    const bom = '\uFEFF';
    const csv = rows.map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([bom + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'yurt-verileri.csv';
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="dormitory-module">
      <section className="kpi-grid" aria-label="Yurt istatistikleri">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Yurt Sayısı</span>
            <div className="kpi-icon icon-indigo">
              <i className="fa-solid fa-building" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{kpis.totalYurt}</h3>
            <div className="kpi-subtext">
              <span>Aktif yurt binası</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Kapasite</span>
            <div className="kpi-icon icon-cyan">
              <i className="fa-solid fa-bed" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.totalKapasite)}</h3>
            <div className="kpi-subtext">
              <span>Toplam yatak kapasitesi</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Dolu Kontenjan</span>
            <div className="kpi-icon icon-emerald">
              <i className="fa-solid fa-user-check" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.totalDolu)}</h3>
            <div className="kpi-subtext">
              <span>%{kpis.genelPct} doluluk oranı</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Boş Kontenjan</span>
            <div className="kpi-icon icon-amber">
              <i className="fa-solid fa-door-open" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.totalBos)}</h3>
            <div className="kpi-subtext">
              <span>%{100 - kpis.genelPct} boşluk oranı</span>
            </div>
          </div>
        </div>
      </section>

      <div className="yurt-main-row">
        <section
          className="section-card yurt-donut-card"
          aria-label="Kampüs doluluk oranları"
        >
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-pie icon-title" /> Kampüse Göre
                Doluluk
              </h2>
              <p>Her kampüsteki yurtların toplam doluluk oranı</p>
            </div>
          </div>

          <div className="campus-donut-wrap">
            <Doughnut
              data={donutChartData}
              options={donutChartOptions}
              className="yurt-donut-canvas"
            />
            <div className="donut-center-label">
              <span className="donut-center-value">%{kpis.genelPct}</span>
              <span className="donut-center-sub">Genel Doluluk</span>
            </div>
          </div>

          <div className="campus-legend">
            {kampusLabels.map((lbl, i) => (
              <div key={lbl} className="campus-legend-item">
                <span
                  className="campus-legend-dot"
                  style={{ background: CAMPUS_PALETTE[i] }}
                />
                <span className="campus-legend-name">{lbl}</span>
                <span className="campus-legend-pct">%{kampusPct[i]}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section-card yurt-table-card" aria-label="Yurt listesi">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-table-list icon-title" /> Yurt Listesi
              </h2>
              <p>Tüm yurtların kapasite ve doluluk detayları</p>
            </div>
            <div className="yurt-header-actions">
              <select
                className="form-control"
                id="filterKampus"
                style={{ minWidth: '160px' }}
                value={activeKampus}
                onChange={(e) => setActiveKampus(e.target.value)}
              >
                <option value="">Tüm Kampüsler</option>
                {kampusOptions.map((kampus) => (
                  <option key={kampus} value={kampus}>
                    {kampus}
                  </option>
                ))}
              </select>
              <button type="button" className="export-btn" onClick={handleExport}>
                <i className="fa-solid fa-file-excel" /> Excel
              </button>
            </div>
          </div>

          <div className="yurt-table-wrap">
            <table className="yurt-table">
              <thead>
                <tr>
                  <th className="col-yurt-ad">Yurt Adı</th>
                  <th className="col-kampus">Kampüs</th>
                  <th className="col-kapasite">Kapasite</th>
                  <th className="col-dolu">Dolu</th>
                  <th className="col-bos">Boş</th>
                  <th className="col-oran">Doluluk</th>
                </tr>
              </thead>
              <tbody>
                {filteredRows.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="yurt-empty-row">
                      Kayıt bulunamadı.
                    </td>
                  </tr>
                ) : (
                  filteredRows.map((y) => {
                    const bos = y.kapasite - y.dolu;
                    const pct = getOccupancyPct(y);
                    const cls = pctClass(pct);

                    return (
                      <tr key={y.ad}>
                        <td className="col-yurt-ad">
                          <span className="yurt-name">{y.ad}</span>
                        </td>
                        <td className="col-kampus">
                          <span className="kampus-badge">{y.kampus}</span>
                        </td>
                        <td className="col-kapasite">{fmt(y.kapasite)}</td>
                        <td className="col-dolu">{fmt(y.dolu)}</td>
                        <td className="col-bos">{fmt(bos)}</td>
                        <td className="col-oran">
                          <div className="oran-wrap">
                            <div className="oran-track">
                              <div
                                className={`oran-bar ${cls}`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <span className="oran-label">%{pct}</span>
                          </div>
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
    </div>
  );
}

export default Dormitories;
