import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';
import FacultyPublicationModal from '../../components/modals/FacultyPublicationModal';
import {
  facultyPublications,
  fmt,
  getRankedFacultiesByType,
  getTypeTotals,
  publicationTypeMeta,
  publicationTypeOrder,
  publicationYears,
  rowTotal,
  sum,
  yearlyPublications,
} from '../../data/academicPublicationsData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './AcademicPublications.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend,
);

const TEXT_COLOR = '#475569';
const GRID_COLOR = 'rgba(0, 0, 0, 0.06)';
const DETAIL_BAR_COLOR = '#2f3a48';
const LABEL_COLOR = '#1e293b';

const barValueLabelsPlugin = {
  id: 'pubBarValueLabels',
  afterDatasetsDraw(chart) {
    const { ctx } = chart;
    const metaDs = chart.getDatasetMeta(0);
    if (!metaDs?.data) return;

    metaDs.data.forEach((bar, index) => {
      const value = chart.data.datasets[0].data[index];
      ctx.save();
      ctx.fillStyle = LABEL_COLOR;
      ctx.font = '600 11px Helvetica, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(String(value), bar.x, bar.y - 6);
      ctx.restore();
    });
  },
};

function AcademicPublications() {
  const [activeType, setActiveType] = useState(null);
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const detailPanelRef = useRef(null);

  const typeTotals = useMemo(() => getTypeTotals(), []);
  const showDetail = Boolean(activeType);
  const detailMeta = activeType ? publicationTypeMeta[activeType] : null;
  const detailSeries = activeType ? yearlyPublications[activeType] : null;

  const overviewData = useMemo(
    () => ({
      labels: publicationYears,
      datasets: publicationTypeOrder.map((type) => {
        const info = publicationTypeMeta[type];
        return {
          label: info.title.toLocaleUpperCase('tr-TR'),
          data: yearlyPublications[type],
          borderColor: info.color,
          backgroundColor: info.color,
          tension: 0.25,
          pointRadius: 4,
          borderWidth: 2,
        };
      }),
    }),
    [],
  );

  const overviewOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: TEXT_COLOR, usePointStyle: true, padding: 18 },
        },
        title: { display: false },
      },
      scales: {
        x: {
          grid: { color: GRID_COLOR },
          ticks: { color: TEXT_COLOR },
        },
        y: {
          beginAtZero: true,
          max: 1800,
          grid: { color: GRID_COLOR },
          ticks: { color: TEXT_COLOR, stepSize: 200 },
        },
      },
    }),
    [],
  );

  const detailKpis = useMemo(() => {
    if (!detailSeries) return null;
    return {
      total: sum(detailSeries),
      last: detailSeries[detailSeries.length - 1],
      avg: Math.round(sum(detailSeries) / detailSeries.length),
    };
  }, [detailSeries]);

  const detailChartData = useMemo(() => {
    if (!activeType || !detailMeta) return null;
    const ranked = getRankedFacultiesByType(activeType);
    return {
      labels: ranked.map((r) => r.name),
      datasets: [
        {
          label: detailMeta.title,
          data: ranked.map((r) => r.value),
          backgroundColor: DETAIL_BAR_COLOR,
          borderRadius: 2,
          maxBarThickness: 42,
        },
      ],
    };
  }, [activeType, detailMeta]);

  const detailChartOptions = useMemo(() => {
    if (!detailMeta) return null;
    return {
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: { top: 28, bottom: 8 } },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => `${detailMeta.title}: ${fmt(ctx.parsed.y)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: TEXT_COLOR,
            maxRotation: 90,
            minRotation: 90,
            autoSkip: false,
            font: { size: 11, weight: '600' },
          },
        },
        y: {
          beginAtZero: true,
          grid: { color: GRID_COLOR },
          ticks: { color: TEXT_COLOR, stepSize: 100 },
        },
      },
    };
  }, [detailMeta]);

  useEffect(() => {
    if (!activeType || !detailPanelRef.current) return;
    detailPanelRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [activeType]);

  return (
    <div className="pub-module">
      <section className="pub-type-grid" aria-label="Yayın türleri">
        {publicationTypeOrder.map((type) => {
          const info = publicationTypeMeta[type];
          return (
            <button
              key={type}
              type="button"
              className={`pub-type-btn${activeType === type ? ' is-active' : ''}`}
              onClick={() => setActiveType(type)}
            >
              <span className="label">{info.title}</span>
              <span className="value">{fmt(typeTotals[type])}</span>
              <span className="hint">Detay & grafik →</span>
            </button>
          );
        })}
      </section>

      <section
        ref={detailPanelRef}
        className={`pub-detail-panel${showDetail ? ' is-visible' : ''}`}
      >
        {showDetail && detailMeta && detailKpis && detailChartData ? (
          <>
            <button
              type="button"
              className="pub-back-btn"
              onClick={() => setActiveType(null)}
            >
              <i className="fa-solid fa-arrow-left" /> Tüm yayınlara dön
            </button>
            <div className="chart-card">
              <div className="chart-header">
                <div>
                  <h3>{detailMeta.title} Detayı</h3>
                  <p>
                    Fakültelere göre {detailMeta.title.toLowerCase()} dağılımı
                    (çoktan aza)
                  </p>
                </div>
              </div>
              <div className="chart-container bar-container pub-detail-chart-box">
                <Bar
                  data={detailChartData}
                  options={detailChartOptions}
                  plugins={[barValueLabelsPlugin]}
                />
              </div>
              <div className="kpi-grid pub-detail-kpis">
                <div className="kpi-card">
                  <div className="kpi-header">
                    <span className="kpi-title">Toplam</span>
                  </div>
                  <div className="kpi-body">
                    <h3 className="kpi-value">{fmt(detailKpis.total)}</h3>
                  </div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-header">
                    <span className="kpi-title">Son Yıl (2025)</span>
                  </div>
                  <div className="kpi-body">
                    <h3 className="kpi-value">{fmt(detailKpis.last)}</h3>
                  </div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-header">
                    <span className="kpi-title">5 Yıl Ortalaması</span>
                  </div>
                  <div className="kpi-body">
                    <h3 className="kpi-value">{fmt(detailKpis.avg)}</h3>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : null}
      </section>

      {!showDetail ? (
        <>
          <section className="charts-row single-row">
            <div className="chart-card">
              <div className="chart-header">
                <div>
                  <h3>
                    <i className="fa-solid fa-chart-line icon-title" /> Yıllara
                    Göre Yayın Sayıları
                  </h3>
                  <p>
                    2021–2025 yılları arasında makale, kitap, bildiri, proje ve
                    araştırma sayıları
                  </p>
                </div>
              </div>
              <div
                className="chart-container bar-container"
                style={{ height: 380 }}
              >
                <Line data={overviewData} options={overviewOptions} />
              </div>
            </div>
          </section>

          <section className="pub-table-card">
            <h3>
              <i className="fa-solid fa-building-columns icon-title" />{' '}
              Fakültelere Göre Yayın Dağılımı
            </h3>
            <p>Fakülte bazında yayın türleri, toplam ve detay</p>
            <div className="pub-table-wrap">
              <table className="pub-table">
                <thead>
                  <tr>
                    <th>Fakülte</th>
                    <th>Makale</th>
                    <th>Kitap</th>
                    <th>Bildiri</th>
                    <th>Proje</th>
                    <th>Araştırma</th>
                    <th>Toplam</th>
                    <th>Detay</th>
                  </tr>
                </thead>
                <tbody>
                  {facultyPublications.map((f) => (
                    <tr key={f.name}>
                      <td>{f.name}</td>
                      <td>{fmt(f.makale)}</td>
                      <td>{fmt(f.kitap)}</td>
                      <td>{fmt(f.bildiri)}</td>
                      <td>{fmt(f.proje)}</td>
                      <td>{fmt(f.arastirma)}</td>
                      <td className="total">{fmt(rowTotal(f))}</td>
                      <td>
                        <button
                          type="button"
                          className="pub-view-btn"
                          title="Bölüm detayını gör"
                          onClick={() => setSelectedFaculty(f)}
                        >
                          <i className="fa-solid fa-eye" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      ) : null}

      <FacultyPublicationModal
        faculty={selectedFaculty}
        onClose={() => setSelectedFaculty(null)}
      />
    </div>
  );
}

export default AcademicPublications;
