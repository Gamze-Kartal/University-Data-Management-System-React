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
import { Bar, Doughnut } from 'react-chartjs-2';
import { lojmanApi } from '../../config/lojmanApi';
import {
  fmt,
  getTipConfig,
  PALETTE,
  pctClass,
} from '../../data/lodgingsData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import './Lodgings.css';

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

function Lodgings() {
  const [activeTip, setActiveTip] = useState('');
  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(true);

  // 1. API'den veriyi çekiyoruz
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await lojmanApi.getDashboard();
        setApiData(data);
      } catch (error) {
        console.error("Lojman verileri çekilirken hata oluştu:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // 2. KPI Kartlarını dolduruyoruz
  const kpis = useMemo(() => {
    if (!apiData) return { totalLojman: 0, totalKapasite: 0, totalDolu: 0, totalBos: 0, genelPct: 0, bosPct: 0 };
    return {
      totalLojman: apiData.totalHousingCount || 0,
      totalKapasite: apiData.totalCapacity || 0,
      totalDolu: apiData.occupiedCapacity || 0,
      totalBos: apiData.emptyCapacity || 0,
      genelPct: apiData.occupiedCapacityRate || 0,
      bosPct: apiData.emptyCapacityRate || 0
    };
  }, [apiData]);

  // 3. Tablo için lojman listesini oluşturuyoruz
  const lojmanList = useMemo(() => {
    if (!apiData || !apiData.housingList) return [];
    return apiData.housingList.map(l => ({
      ad: l.housingName,
      kampus: l.campusName,
      tip: l.personnelType,
      kapasite: l.capacity,
      dolu: l.occupied,
      bos: l.empty,
      pct: l.occupancyRate
    }));
  }, [apiData]);

  // 4. Tablodaki filtreleme işlemi
  const filteredLodgings = useMemo(
    () => lojmanList.filter((l) => !activeTip || l.tip === activeTip),
    [activeTip, lojmanList],
  );

  // 5. Personel Tipleri kartları ve Bar Grafiği için veriyi hazırlıyoruz (usageByPersonnelType)
  const tipMap = useMemo(() => {
    if (!apiData || !apiData.usageByPersonnelType) return {};
    const map = {};
    apiData.usageByPersonnelType.forEach(u => {
      map[u.personnelType] = {
        kapasite: u.capacity,
        dolu: u.occupied,
        bos: u.empty,
        pct: u.usageRate
      };
    });
    return map;
  }, [apiData]);

  const tipLabels = useMemo(() => Object.keys(tipMap), [tipMap]);
  
  const sortedTipOptions = useMemo(
    () => [...tipLabels].sort((a, b) => a.localeCompare(b, 'tr')),
    [tipLabels],
  );

  const barChartData = useMemo(
    () => ({
      labels: tipLabels,
      datasets: [
        {
          label: 'Dolu',
          data: tipLabels.map((t) => tipMap[t].dolu),
          backgroundColor: tipLabels.map((_, i) => `${PALETTE[i % PALETTE.length]}cc`),
          borderRadius: 6,
          borderSkipped: false,
        },
        {
          label: 'Boş',
          data: tipLabels.map((t) => tipMap[t].bos),
          backgroundColor: tipLabels.map((_, i) => `${PALETTE[i % PALETTE.length]}33`),
          borderRadius: 6,
          borderSkipped: false,
        },
      ],
    }),
    [tipLabels, tipMap],
  );

  const barChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: { color: TEXT_COLOR, boxWidth: 12, font: { size: 12 } },
        },
        tooltip: {
          callbacks: {
            afterBody(ctx) {
              const tip = tipLabels[ctx[0].dataIndex];
              const pct = tipMap[tip].pct;
              return `  Kullanım: %${pct}`;
            },
          },
        },
      },
      scales: {
        x: {
          stacked: false,
          ticks: { color: TEXT_COLOR, font: { size: 11 }, maxRotation: 20 },
          grid: { display: false },
        },
        y: {
          beginAtZero: true,
          ticks: { color: TEXT_COLOR, stepSize: 10 },
          grid: { color: GRID_COLOR },
        },
      },
    }),
    [tipLabels, tipMap],
  );

  const donutChartData = useMemo(
    () => ({
      labels: ['Dolu', 'Boş'],
      datasets: [
        {
          data: [kpis.totalDolu, kpis.totalBos],
          backgroundColor: ['rgba(99,102,241,0.85)', 'rgba(203,213,225,0.4)'],
          borderWidth: 0,
          hoverOffset: 6,
        },
      ],
    }),
    [kpis.totalBos, kpis.totalDolu],
  );

  const donutChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '72%',
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label(ctx) {
              const pct = Math.round((ctx.parsed / kpis.totalKapasite) * 100);
              return ` ${ctx.label}: ${ctx.parsed} daire (%${pct})`;
            },
          },
        },
      },
    }),
    [kpis.totalKapasite],
  );

  const donutLegend = useMemo(
    () => [
      { label: 'Dolu', value: kpis.totalDolu, color: '#6366f1' },
      { label: 'Boş', value: kpis.totalBos, color: '#cbd5e1' },
    ],
    [kpis.totalBos, kpis.totalDolu],
  );

  const handleExport = () => {
    const rows = [
      ['Lojman Adı', 'Kampüs', 'Personel Tipi', 'Kapasite', 'Dolu', 'Boş', 'Doluluk %'],
      ...lojmanList.map((l) => [l.ad, l.kampus, l.tip, l.kapasite, l.dolu, l.bos, `${l.pct}%`]),
    ];
    const bom = '\uFEFF';
    const csv = rows.map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([bom + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'lojman-verileri.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px' }}>
        <p style={{ color: '#6b7280', fontSize: '1.2rem' }}>Lojman Verileri Yükleniyor...</p>
      </div>
    );
  }

  return (
    <div className="lodging-module">
      <section className="kpi-grid" aria-label="Lojman istatistikleri">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Lojman</span>
            <div className="kpi-icon icon-indigo">
              <i className="fa-solid fa-house-chimney" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{kpis.totalLojman}</h3>
            <div className="kpi-subtext">
              <span>Aktif lojman binası</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Kapasite</span>
            <div className="kpi-icon icon-cyan">
              <i className="fa-solid fa-door-closed" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.totalKapasite)}</h3>
            <div className="kpi-subtext">
              <span>Toplam daire kapasitesi</span>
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
              <span>%{kpis.bosPct} boşluk oranı</span>
            </div>
          </div>
        </div>
      </section>

      <div className="personel-cards-row">
        {tipLabels.map((tip, i) => {
          const stats = tipMap[tip];
          const pct = stats.pct;
          const cfg = getTipConfig(tip, i);

          return (
            <div
              key={tip}
              className="personel-card"
              style={{ '--tip-color': cfg.color }}
            >
              <div className="personel-card-head">
                <span
                  className="personel-card-ico"
                  style={{ background: `${cfg.color}22`, color: cfg.color }}
                >
                  <i className={`fa-solid ${cfg.ico}`} />
                </span>
                <div>
                  <h3 className="personel-card-title">{tip}</h3>
                  <p className="personel-card-sub">
                    {stats.dolu} / {stats.kapasite} daire kullanımda
                  </p>
                </div>
              </div>
              <div className="personel-card-stats">
                <div className="pstat">
                  <span>Kapasite</span>
                  <strong>{stats.kapasite}</strong>
                </div>
                <div className="pstat">
                  <span>Dolu</span>
                  <strong>{stats.dolu}</strong>
                </div>
                <div className="pstat">
                  <span>Boş</span>
                  <strong>{stats.kapasite - stats.dolu}</strong>
                </div>
              </div>
              <div className="personel-progress-wrap">
                <div className="personel-progress-label">
                  <span>Kullanım Oranı</span>
                  <span>%{pct}</span>
                </div>
                <div className="personel-progress-track">
                  <div
                    className="personel-progress-bar"
                    style={{ width: `${pct}%`, background: cfg.color }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="lojman-main-row">
        <section className="section-card lojman-chart-card" aria-label="Personel tipi kullanım dağılımı">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-bar icon-title" /> Personel Tipine Göre Kullanım
              </h2>
              <p>Her personel tipinin lojman kullanım oranı</p>
            </div>
          </div>
          <div className="lojman-chart-wrap">
            <Bar data={barChartData} options={barChartOptions} />
          </div>
        </section>

        <section className="section-card lojman-donut-card" aria-label="Genel doluluk dağılımı">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-pie icon-title" /> Genel Doluluk Dağılımı
              </h2>
              <p>Dolu / boş kontenjan oranı</p>
            </div>
          </div>
          <div className="lojman-donut-wrap">
            <Doughnut data={donutChartData} options={donutChartOptions} />
            <div className="donut-center-label">
              <span className="donut-center-value">%{kpis.genelPct}</span>
              <span className="donut-center-sub">Doluluk</span>
            </div>
          </div>
          <div className="donut-legend">
            {donutLegend.map(({ label, value, color }) => {
              const pct = Math.round((value / kpis.totalKapasite) * 100);
              return (
                <div key={label} className="donut-legend-item">
                  <span className="donut-legend-dot" style={{ background: color }} />
                  <span>
                    {label} — <strong>{value}</strong> daire (%{pct})
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      <section className="section-card lojman-list-card" aria-label="Lojman listesi">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-table-list icon-title" /> Lojman Listesi
            </h2>
            <p>Tüm lojman binalarının kapasite ve doluluk detayları</p>
          </div>
          <div className="lojman-header-actions">
            <select
              className="form-control"
              value={activeTip}
              onChange={(e) => setActiveTip(e.target.value)}
              style={{ minWidth: '180px' }}
            >
              <option value="">Tüm Personel Tipleri</option>
              {sortedTipOptions.map((tip) => (
                <option key={tip} value={tip}>
                  {tip}
                </option>
              ))}
            </select>
            <button type="button" className="export-btn" onClick={handleExport}>
              <i className="fa-solid fa-file-excel" /> Excel
            </button>
          </div>
        </div>

        <div className="lojman-table-wrap">
          <table className="lojman-table">
            <thead>
              <tr>
                <th className="col-lojman-ad">Lojman Adı</th>
                <th className="col-kampus">Kampüs</th>
                <th className="col-tip">Personel Tipi</th>
                <th className="col-kapasite">Kapasite</th>
                <th className="col-dolu">Dolu</th>
                <th className="col-bos">Boş</th>
                <th className="col-oran">Doluluk</th>
              </tr>
            </thead>
            <tbody>
              {filteredLodgings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="empty-row">
                    Kayıt bulunamadı.
                  </td>
                </tr>
              ) : (
                filteredLodgings.map((l) => {
                  const bcls = pctClass(l.pct);
                  const cfg = getTipConfig(l.tip);

                  return (
                    <tr key={l.ad}>
                      <td className="col-lojman-ad">
                        <span className="lojman-name">{l.ad}</span>
                      </td>
                      <td className="col-kampus">
                        <span className="kampus-badge">{l.kampus}</span>
                      </td>
                      <td className="col-tip">
                        <span
                          className="tip-badge"
                          style={{
                            background: `${cfg.color}22`,
                            color: cfg.color,
                            borderColor: `${cfg.color}44`,
                          }}
                        >
                          {l.tip}
                        </span>
                      </td>
                      <td className="col-kapasite">{l.kapasite}</td>
                      <td className="col-dolu">{l.dolu}</td>
                      <td className="col-bos">{l.bos}</td>
                      <td className="col-oran">
                        <div className="oran-wrap">
                          <div className="oran-track">
                            <div className={`oran-bar ${bcls}`} style={{ width: `${l.pct}%` }} />
                          </div>
                          <span className="oran-label">%{l.pct}</span>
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
  );
}

export default Lodgings;