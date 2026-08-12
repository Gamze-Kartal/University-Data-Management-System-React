import { useEffect, useMemo, useState } from 'react';
import {
  getAssetsSummary,
  getAssetsSquareMeter,
  getAssetsRealEstates,
  getAssetsLaboratories,
  exportAssetsLaboratories,
  getAssetsAreaDistribution,
} from '../../config/tasinmazlarVeVarliklar';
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
import { filterLaboratories, 
  fmt, 
  fmtM2, 
  getFacultyOptions,
  metrekareKullanim, 
  tasinmazlar, 
  TUR_COLORS, } from '../../data/assetsData';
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

  const [kpis, setKpis] = useState({
    tasinmazSayisi: 0,
    toplamKapali: 0,
    toplamAcik: 0,
    aktifLab: 0,
  });

  const [squareMeterData, setSquareMeterData] = useState([]);

  useEffect(() => {
  getAssetsSummary()
    .then((data) => {
      setKpis({
        tasinmazSayisi: data.totalRealEstateCount,
        toplamKapali: data.totalIndoorArea,
        toplamAcik: data.totalOutdoorArea,
        aktifLab: data.activeLaboratoryCount,
      });
    })
    .catch((error) => {
      console.error('Varlık özeti alınamadı:', error);
    });
}, []);

useEffect(() => {
  getAssetsSquareMeter()
    .then((data) => {
      setSquareMeterData(data);
    })
    .catch((error) => {
      console.error('Metrekare verileri alınamadı:', error);
    });
}, []);

const [realEstates, setRealEstates] = useState([]);

const [realEstateCounts, setRealEstateCounts] = useState({
  research: 0,
  education: 0,
  sports: 0,
  culture: 0,
  housing: 0,
  warehouse: 0,
});

const [laboratories, setLaboratories] = useState([]);
const [facultyList, setFacultyList] = useState([]);

const [areaDistribution, setAreaDistribution] = useState({
  totalOutdoorArea: 0,
  totalIndoorArea: 0,
  areaDistributionByCampus: [],
});

useEffect(() => {
  getAssetsRealEstates()
    .then((data) => {
      setRealEstates(data.realEstateList);

      setRealEstateCounts({
        research: data.researchRealEstateCount,
        education: data.educationRealEstateCount,
        sports: data.sportsRealEstateCount,
        culture: data.cultureRealEstateCount,
        housing: data.housingRealEstateCount,
        warehouse: data.warehouseRealEstateCount,
      });
    })
    .catch((error) => {
      console.error('Taşınmaz verileri alınamadı:', error);
    });
}, []);

useEffect(() => {
  getAssetsLaboratories()
    .then((data) => {
      setLaboratories(data.laboratoryList);
      setFacultyList(data.facultyList);
    })
    .catch((error) => {
      console.error('Laboratuvar verileri alınamadı:', error);
    });
}, []);

useEffect(() => {
  getAssetsAreaDistribution()
    .then((data) => {
      setAreaDistribution(data);
    })
    .catch((error) => {
      console.error('Alan dağılımı alınamadı:', error);
    });
}, []);
  
  const facultyOptions = useMemo(
    () => facultyList.map((faculty) => faculty.facultyName),
    [facultyList],
  );
  const filteredLabs = useMemo(() => {
  if (!facultyFilter) {
    return laboratories;
  }

  return laboratories.filter(
    (lab) => lab.facultyName === facultyFilter,
  );
}, [laboratories, facultyFilter]);
  const totalM2 = useMemo(
  () =>
    squareMeterData.reduce(
      (total, item) => total + Number(item.areaAmount || 0),
      0,
    ),
  [squareMeterData],
);

  const alanPieData = useMemo(
    () => ({
      labels: ['Kapalı Alan', 'Açık Alan'],
      datasets: [
        {
          data: [
            areaDistribution.totalIndoorArea,
            areaDistribution.totalOutdoorArea,
          ],
          backgroundColor: ['#f59e0b', '#10b981'],
          borderWidth: 0,
          hoverOffset: 6,
        },
      ],
    }),
    [areaDistribution],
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
    labels: areaDistribution.areaDistributionByCampus.map(
      (item) => item.campusName,
    ),
    datasets: [
      {
        label: 'Kapalı (m²)',
        data: areaDistribution.areaDistributionByCampus.map(
          (item) => item.indoorArea,
        ),
        backgroundColor: 'rgba(245,158,11,0.8)',
        borderRadius: 6,
        borderSkipped: false,
      },
      {
        label: 'Açık (m²)',
        data: areaDistribution.areaDistributionByCampus.map(
          (item) => item.outdoorArea,
        ),
        backgroundColor: 'rgba(16,185,129,0.8)',
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  }),
  [areaDistribution],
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
    labels: squareMeterData.map((item) => item.areaType),
    datasets: [
      {
        label: 'Alan (m²)',
        data: squareMeterData.map((item) => item.areaAmount),
        backgroundColor: squareMeterData.map((item) => {
          const oldItem = metrekareKullanim.find(
            (old) => old.ad === item.areaType,
          );

          return oldItem?.color;
        }),
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  }),
  [squareMeterData],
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

  const handleExportLabs = async () => {
    try {
      const blob = await exportAssetsLaboratories();

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');

      link.href = url;
      link.download = 'laboratuvar-verileri.xlsx';

      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Laboratuvar Excel dosyası alınamadı:', error);
    }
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
          <div
            className="varlik-mini-card"
            style={{ '--v-color': TUR_COLORS.Eğitim || '#6366f1' }}
          >
            <span className="varlik-mini-label">Eğitim</span>
            <span className="varlik-mini-value">
              {realEstateCounts.education}
            </span>
          </div>

          <div
            className="varlik-mini-card"
            style={{ '--v-color': TUR_COLORS.Kültür || '#6366f1' }}
          >
            <span className="varlik-mini-label">Kültür</span>
            <span className="varlik-mini-value">
              {realEstateCounts.culture}
            </span>
          </div>

          <div
            className="varlik-mini-card"
            style={{ '--v-color': TUR_COLORS.Spor || '#6366f1' }}
          >
            <span className="varlik-mini-label">Spor</span>
            <span className="varlik-mini-value">
              {realEstateCounts.sports}
            </span>
          </div>

          <div
            className="varlik-mini-card"
            style={{ '--v-color': TUR_COLORS.Konut || '#6366f1' }}
          >
            <span className="varlik-mini-label">Konut</span>
            <span className="varlik-mini-value">
              {realEstateCounts.housing}
            </span>
          </div>

          <div
            className="varlik-mini-card"
            style={{ '--v-color': TUR_COLORS.Araştırma || '#6366f1' }}
          >
            <span className="varlik-mini-label">Araştırma</span>
            <span className="varlik-mini-value">
              {realEstateCounts.research}
            </span>
          </div>

          <div
            className="varlik-mini-card"
            style={{ '--v-color': TUR_COLORS.Depo || '#6366f1' }}
          >
            <span className="varlik-mini-label">Depo</span>
            <span className="varlik-mini-value">
              {realEstateCounts.warehouse}
            </span>
          </div>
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
              {realEstates.map((item) => {
                const color = TUR_COLORS[item.type] || '#6366f1';

                return (
                  <tr key={item.realEstateName}>
                    <td>
                      <strong>{item.realEstateName}</strong>
                    </td>

                    <td>
                      <span
                        className="varlik-badge"
                        style={{
                          background: `${color}22`,
                          color,
                        }}
                      >
                        {item.type}
                      </span>
                    </td>

                    <td>{item.campusName}</td>

                    <td className="num">{fmt(item.area)}</td>

                    <td>
                      <span
                        className={`varlik-status ${
                          item.status === 'Aktif' ? 'is-active' : 'is-maint'
                        }`}
                      >
                        {item.status}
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
          {squareMeterData.map((item) => {
            const pct = item.percentageShare;
            const oldItem = metrekareKullanim.find(
              (old) => old.ad === item.areaType,
            );
            return (
              <div
                key={item.ad}
                className="varlik-type-card"
                style={{ '--v-color': oldItem?.color }}
              >
                <div className="varlik-type-head">
                  <span
                    className="varlik-type-ico"
                    style={{
                      background: `${oldItem?.color}22`,
                      color: oldItem?.color,
                    }}
                  >
                    <i className="fa-solid fa-ruler-combined" />
                  </span>
                  <div>
                    <h3 className="varlik-type-title">{item.areaType}</h3>
                    <p className="varlik-type-sub">{pct}% pay</p>
                  </div>
                </div>
                <p className="varlik-type-value">{fmtM2(item.areaAmount)}</p>
                <div className="varlik-progress-track">
                  <div
                    className="varlik-progress-bar"
                    style={{ width: `${pct}%`, background: oldItem?.color }}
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
                  <tr key={`${lab.laboratoryName}-${lab.facultyName}`}>
                    <td>
                      <strong>{lab.laboratoryName}</strong>
                    </td>
                    <td>{lab.facultyName}</td>
                    <td className="num">{lab.capacity}</td>
                    <td className="num">{fmt(lab.area)}</td>
                    <td>
                      <span
                        className={`varlik-status ${
                          lab.status === 'Aktif' ? 'is-active' : 'is-maint'
                        }`}
                      >
                        {lab.status}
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
