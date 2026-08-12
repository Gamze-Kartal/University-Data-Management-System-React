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
  fmt,
  publicationTypeMeta,
  publicationTypeOrder,
} from '../../data/academicPublicationsData';
import {
  getPublicationSummary,
  getPublicationFaculties,
  getPublicationFacultyDetail,
  getPublicationTypeDetail,
} from '../../services/publicationApi';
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

const normalizeType = (type) =>
  String(type ?? '')
    .toLocaleLowerCase('tr-TR')
    .replaceAll('ı', 'i')
    .replaceAll('ş', 's')
    .replaceAll('ğ', 'g')
    .replaceAll('ü', 'u')
    .replaceAll('ö', 'o')
    .replaceAll('ç', 'c');

const TYPE_FIELD_MAP = {
  article: 'articleCount',
  makale: 'articleCount',
  book: 'bookCount',
  kitap: 'bookCount',
  proceeding: 'proceedingCount',
  bildiri: 'proceedingCount',
  project: 'projectCount',
  proje: 'projectCount',
  research: 'researchCount',
  arastirma: 'researchCount',
};

const TYPE_API_MAP = {
  article: 'ARTICLE',
  makale: 'ARTICLE',
  book: 'BOOK',
  kitap: 'BOOK',
  proceeding: 'PROCEEDING',
  bildiri: 'PROCEEDING',
  project: 'PROJECT',
  proje: 'PROJECT',
  research: 'RESEARCH',
  arastirma: 'RESEARCH',
};

const getFieldForType = (type) => TYPE_FIELD_MAP[normalizeType(type)];
const getApiType = (type) => TYPE_API_MAP[normalizeType(type)] ?? String(type).toUpperCase();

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
  const [summary, setSummary] = useState(null);
  const [faculties, setFaculties] = useState([]);
  const [typeDetail, setTypeDetail] = useState(null);
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [loadingFaculty, setLoadingFaculty] = useState(false);
  const detailPanelRef = useRef(null);

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const [summaryData, facultyData] = await Promise.all([
          getPublicationSummary(),
          getPublicationFaculties(),
        ]);

        setSummary(summaryData);
        setFaculties(facultyData);

        console.log('Yayın özeti API cevabı:', summaryData);
        console.log('Fakülte yayınları API cevabı:', facultyData);
      } catch (error) {
        console.error('Akademik yayınlar API hatası:', error);
      }
    };

    fetchOverview();
  }, []);

  useEffect(() => {
    if (!activeType) {
      setTypeDetail(null);
      return;
    }

    const fetchTypeDetail = async () => {
      try {
        const data = await getPublicationTypeDetail(getApiType(activeType));
        setTypeDetail(data);
        console.log('Yayın türü detay API cevabı:', data);
      } catch (error) {
        console.error('Yayın türü detay API hatası:', error);
      }
    };

    fetchTypeDetail();
  }, [activeType]);

  const typeTotals = useMemo(() => {
    const totals = {};

    publicationTypeOrder.forEach((type) => {
      const field = getFieldForType(type);
      totals[type] = field ? summary?.[field] ?? 0 : 0;
    });

    return totals;
  }, [summary]);

  const years = useMemo(
    () => (summary?.publicationCountByYear ?? []).map((item) => item.year),
    [summary],
  );

  const showDetail = Boolean(activeType);
  const detailMeta = activeType ? publicationTypeMeta[activeType] : null;

  const overviewData = useMemo(
    () => ({
      labels: years,
      datasets: publicationTypeOrder.map((type) => {
        const info = publicationTypeMeta[type];
        const field = getFieldForType(type);

        return {
          label: info.title.toLocaleUpperCase('tr-TR'),
          data: (summary?.publicationCountByYear ?? []).map(
            (item) => (field ? item[field] ?? 0 : 0),
          ),
          borderColor: info.color,
          backgroundColor: info.color,
          tension: 0.25,
          pointRadius: 4,
          borderWidth: 2,
        };
      }),
    }),
    [summary, years],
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
          grid: { color: GRID_COLOR },
          ticks: { color: TEXT_COLOR },
        },
      },
    }),
    [],
  );

  const detailKpis = useMemo(() => {
    if (!typeDetail) return null;

    return {
      total: typeDetail.totalPublicationCount ?? 0,
      last: typeDetail.lastYearPublicationCount ?? 0,
      avg: typeDetail.fiveYearAveragePublicationCount ?? 0,
    };
  }, [typeDetail]);

  const detailChartData = useMemo(() => {
    if (!activeType || !detailMeta || !typeDetail) return null;

    const ranked = [...(typeDetail.facultyDistribution ?? [])].sort(
      (a, b) => b.publicationCount - a.publicationCount,
    );

    return {
      labels: ranked.map((item) => item.facultyName),
      datasets: [
        {
          label: detailMeta.title,
          data: ranked.map((item) => item.publicationCount),
          backgroundColor: DETAIL_BAR_COLOR,
          borderRadius: 2,
          maxBarThickness: 42,
        },
      ],
    };
  }, [activeType, detailMeta, typeDetail]);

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
          ticks: { color: TEXT_COLOR },
        },
      },
    };
  }, [detailMeta]);

  useEffect(() => {
    if (!activeType || !detailPanelRef.current) return;
    detailPanelRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [activeType]);

  const handleFacultyDetail = async (faculty) => {
    try {
      setLoadingFaculty(true);

      const data = await getPublicationFacultyDetail(faculty.facultyId);

      setSelectedFaculty({
        name: data.facultyName,
        depts: (data.departmentList ?? []).map((department) => ({
          name: department.departmentName,
          makale: department.articleCount,
          kitap: department.bookCount,
          bildiri: department.proceedingCount,
          proje: department.projectCount,
          arastirma: department.researchCount,
          total: department.totalPublicationCount,
        })),
      });

      console.log('Fakülte detay API cevabı:', data);
    } catch (error) {
      console.error('Fakülte detay API hatası:', error);
    } finally {
      setLoadingFaculty(false);
    }
  };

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
                    <span className="kpi-title">Son Yıl</span>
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
                  <p>Yıllara göre makale, kitap, bildiri, proje ve araştırma sayıları</p>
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
                  {faculties.map((faculty) => (
                    <tr key={faculty.facultyId}>
                      <td>{faculty.facultyName}</td>
                      <td>{fmt(faculty.articleCount)}</td>
                      <td>{fmt(faculty.bookCount)}</td>
                      <td>{fmt(faculty.proceedingCount)}</td>
                      <td>{fmt(faculty.projectCount)}</td>
                      <td>{fmt(faculty.researchCount)}</td>
                      <td className="total">
                        {fmt(faculty.totalPublicationCount)}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="pub-view-btn"
                          title="Bölüm detayını gör"
                          disabled={loadingFaculty}
                          onClick={() => handleFacultyDetail(faculty)}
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