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

import {
  BAR_COLORS,
  burslar,
  CAT_COLORS,
  filterScholarships,
  fmt,
  fmtCount,
  getKurumOptions,
  KATEGORI_BADGE_CLASS,
  KATEGORI_ICONS,
} from '../../data/scholarshipsData';

import { getScholarshipsDashboard } from '../../services/scholarshipApi';

import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import './Scholarships.css';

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

const CATEGORY_STYLE_CONFIG = [
  {
    cardClass: 'cat-yemek',
    icoClass: 'cat-ico-yemek',
    icon: 'fa-utensils',
  },
  {
    cardClass: 'cat-nakdi',
    icoClass: 'cat-ico-nakdi',
    icon: 'fa-coins',
  },
  {
    cardClass: 'cat-yurt',
    icoClass: 'cat-ico-yurt',
    icon: 'fa-building',
  },
];

function CategoryBadge({ kategori }) {
  const badgeClass = KATEGORI_BADGE_CLASS[kategori] ?? '';
  const icon = KATEGORI_ICONS[kategori] ?? 'fa-tag';

  return (
    <span className={`kategori-badge ${badgeClass}`}>
      <i className={`fa-solid ${icon}`} /> {kategori}
    </span>
  );
}

function Scholarships() {
  const [dashboardData, setDashboardData] = useState(null);

  const [draftName, setDraftName] = useState('');
  const [draftKurum, setDraftKurum] = useState('');
  const [draftKategori, setDraftKategori] = useState('');

  const [appliedFilters, setAppliedFilters] = useState({
    name: '',
    kurum: '',
    kategori: '',
  });

  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    const fetchScholarshipsDashboard = async () => {
      try {
        const data = await getScholarshipsDashboard();

        setDashboardData(data);

        console.log('Burs dashboard API cevabı:', data);
      } catch (error) {
        console.error('Burs dashboard API hatası:', error);
      }
    };

    fetchScholarshipsDashboard();
  }, []);

  const generalStatistics = dashboardData?.generalStatistics ?? [];

  const scholarshipCategoryDetails =
    dashboardData?.scholarshipCategoryDetails ?? [];

  const scholarshipCountByInstitution =
    dashboardData?.scholarshipCountByInstitution ?? [];

  const categoryDistribution =
    dashboardData?.categoryDistribution ?? [];

  const totalStudents =
    generalStatistics.scholarshipStudentCount ?? 0;

  const paidAmount =
    generalStatistics.paidScholarshipAmount ?? 0;

  const yearEndEstimate =
    generalStatistics.yearEndEstimate ?? 0;

  const kurumLabels = useMemo(
    () =>
      scholarshipCountByInstitution.map(
        (item) => item.institutionName,
      ),
    [scholarshipCountByInstitution],
  );

  const kurumCounts = useMemo(
    () =>
      scholarshipCountByInstitution.map(
        (item) => item.scholarshipCount,
      ),
    [scholarshipCountByInstitution],
  );

  const kurumChartData = useMemo(
    () => ({
      labels: kurumLabels,
      datasets: [
        {
          label: 'Burs Sayısı',
          data: kurumCounts,
          backgroundColor: BAR_COLORS.slice(
            0,
            Math.max(kurumLabels.length, 1),
          ),
          borderRadius: 8,
          borderSkipped: false,
        },
      ],
    }),
    [kurumLabels, kurumCounts],
  );

  const kurumChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,

      plugins: {
        legend: {
          display: false,
        },

        tooltip: {
          callbacks: {
            label(context) {
              return ` ${context.parsed.y.toLocaleString(
                'tr-TR',
              )} burs`;
            },
          },
        },
      },

      scales: {
        x: {
          ticks: {
            color: TEXT_COLOR,
            maxRotation: 30,
            font: {
              size: 11,
            },
          },

          grid: {
            display: false,
          },
        },

        y: {
          beginAtZero: true,

          ticks: {
            color: TEXT_COLOR,
            precision: 0,
            callback(value) {
              return Number(value).toLocaleString('tr-TR');
            },
          },

          grid: {
            color: GRID_COLOR,
          },
        },
      },
    }),
    [],
  );

  const catLabels = useMemo(
    () =>
      categoryDistribution.map(
        (item) => item.category,
      ),
    [categoryDistribution],
  );

  const catValues = useMemo(
    () =>
      categoryDistribution.map(
        (item) => item.studentCount,
      ),
    [categoryDistribution],
  );

  const donutChartData = useMemo(
    () => ({
      labels: catLabels,

      datasets: [
        {
          data: catValues,
          backgroundColor: CAT_COLORS,
          borderWidth: 0,
          hoverOffset: 6,
        },
      ],
    }),
    [catLabels, catValues],
  );

  const donutChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '68%',

      plugins: {
        legend: {
          display: false,
        },

        tooltip: {
          callbacks: {
            label(context) {
              const item =
                categoryDistribution[context.dataIndex];

              const ratio = item?.ratio ?? 0;

              return ` ${
                context.label
              }: ${context.parsed.toLocaleString(
                'tr-TR',
              )} öğrenci (%${ratio})`;
            },
          },
        },
      },
    }),
    [categoryDistribution],
  );

  const kurumOptions = useMemo(
    () => getKurumOptions(),
    [],
  );

  const kategoriOptions = useMemo(
    () =>
      [...new Set(burslar.map((item) => item.kategori))],
    [],
  );

  const filteredRows = useMemo(
    () =>
      filterScholarships(
        burslar,
        appliedFilters,
      ),
    [appliedFilters],
  );

  const selectedScholarship = useMemo(
    () =>
      burslar.find(
        (item) => item.id === selectedId,
      ) ?? null,
    [selectedId],
  );

  useEffect(() => {
    if (!selectedScholarship) return undefined;

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setSelectedId(null);
      }
    }

    document.addEventListener(
      'keydown',
      onKeyDown,
    );

    return () =>
      document.removeEventListener(
        'keydown',
        onKeyDown,
      );
  }, [selectedScholarship]);

  function applyFilters() {
    setAppliedFilters({
      name: draftName.trim(),
      kurum: draftKurum,
      kategori: draftKategori,
    });
  }

  function clearFilters() {
    setDraftName('');
    setDraftKurum('');
    setDraftKategori('');

    setAppliedFilters({
      name: '',
      kurum: '',
      kategori: '',
    });
  }

  function handleExport() {
    const rows = [
      [
        'Burs Adı',
        'Kategori',
        'Kurum',
        'Başlangıç',
        'Bitiş',
        'Öğrenci Sayısı',
        'Toplam Miktar (₺)',
      ],

      ...burslar.map((b) => [
        b.ad,
        b.kategori,
        b.kurum,
        b.baslangic,
        b.bitis,
        b.ogrenciSayisi,
        b.toplamMiktar,
      ]),
    ];

    const bom = '\uFEFF';

    const csv = rows
      .map((row) =>
        row
          .map((cell) => `"${cell}"`)
          .join(','),
      )
      .join('\n');

    const blob = new Blob(
      [bom + csv],
      {
        type: 'text/csv;charset=utf-8;',
      },
    );

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement('a');

    link.href = url;
    link.download = 'burs-listesi.csv';
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="scholarship-module">
      <section
        className="kpi-grid"
        aria-label="Burs istatistikleri"
      >
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">
              Burs Alan Öğrenci
            </span>

            <div className="kpi-icon icon-indigo">
              <i className="fa-solid fa-user-graduate" />
            </div>
          </div>

          <div className="kpi-body">
            <h3 className="kpi-value">
              {fmtCount(totalStudents)}
            </h3>

            <div className="kpi-subtext">
              <span>
                Aktif burslu öğrenci sayısı
              </span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">
              Ödenen Burs Miktarı
            </span>

            <div className="kpi-icon icon-emerald">
              <i className="fa-solid fa-money-bill-wave" />
            </div>
          </div>

          <div className="kpi-body">
            <h3 className="kpi-value">
              {fmt(paidAmount)}
            </h3>

            <div className="kpi-subtext">
              <span>
                Bu yıl ödenen toplam tutar
              </span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">
              Yıl Sonu Tahmini
            </span>

            <div className="kpi-icon icon-amber">
              <i className="fa-solid fa-calendar-check" />
            </div>
          </div>

          <div className="kpi-body">
            <h3 className="kpi-value">
              {fmt(yearEndEstimate)}
            </h3>

            <div className="kpi-subtext">
              <span>
                Yıl sonuna kadar ödenecek tutar
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="cat-cards-row">
        {scholarshipCategoryDetails.map(
          (category, index) => {
            const config =
              CATEGORY_STYLE_CONFIG[
                index %
                  CATEGORY_STYLE_CONFIG.length
              ];

            return (
              <div
                key={category.category}
                className={`cat-detail-card ${config.cardClass}`}
              >
                <div className="cat-card-head">
                  <span
                    className={`cat-card-ico ${config.icoClass}`}
                  >
                    <i
                      className={`fa-solid ${config.icon}`}
                    />
                  </span>

                  <div>
                    <h3 className="cat-card-title">
                      {category.category}
                    </h3>

                    <p className="cat-card-sub">
                      Burs kategori özeti
                    </p>
                  </div>
                </div>

                <div className="cat-card-divider" />

                <div className="cat-card-rows">
                  <div className="cat-row">
                    <span>
                      Faydalanan Öğrenci
                    </span>

                    <strong>
                      {fmtCount(
                        category.beneficiaryStudentCount,
                      )}
                    </strong>
                  </div>

                  <div className="cat-row">
                    <span>
                      Aylık Kişi Başı
                    </span>

                    <strong>
                      ₺
                      {fmtCount(
                        category.monthlyAmountPerPerson,
                      )}
                    </strong>
                  </div>

                  <div className="cat-row">
                    <span>
                      Toplam Bütçe
                    </span>

                    <strong>
                      ₺
                      {fmtCount(
                        category.totalBudget,
                      )}
                    </strong>
                  </div>
                </div>

                <div className="cat-progress-wrap">
                  <div className="cat-progress-label">
                    <span>
                      Kullanım Oranı
                    </span>

                    <span>
                      %{category.usageRate}
                    </span>
                  </div>

                  <div className="cat-progress-track">
                    <div
                      className="cat-progress-bar"
                      style={{
                        width: `${Math.min(
                          Number(
                            category.usageRate ??
                              0,
                          ),
                          100,
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          },
        )}
      </div>

      <div className="summary-cards-row">
        <div className="summary-card summary-paid">
          <div className="summary-card-head">
            <span className="summary-ico">
              <i className="fa-solid fa-circle-check" />
            </span>

            <div>
              <h3 className="summary-title">
                Bu Yıl Ödenen Toplam Burs
              </h3>

              <p className="summary-sub">
                Güncel burs ödemeleri
              </p>
            </div>
          </div>

          <p className="summary-big">
            {fmt(paidAmount)}
          </p>
        </div>

        <div className="summary-card summary-forecast">
          <div className="summary-card-head">
            <span className="summary-ico">
              <i className="fa-solid fa-chart-line" />
            </span>

            <div>
              <h3 className="summary-title">
                Yıl Sonu Ödenmiş Olacak Burs
              </h3>

              <p className="summary-sub">
                Yıl sonuna kadar tahmini toplam
              </p>
            </div>
          </div>

          <p className="summary-big">
            {fmt(yearEndEstimate)}
          </p>
        </div>
      </div>

      <div className="burs-charts-row">
        <section
          className="section-card burs-chart-card"
          aria-label="Burs ve kurum grafiği"
        >
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-bar icon-title" />{' '}
                Burs Sayısı &amp; Kurum Dağılımı
              </h2>

              <p>
                Her kurumun sağladığı burs adedi
                karşılaştırması
              </p>
            </div>
          </div>

          <div className="burs-chart-wrap">
            <Bar
              data={kurumChartData}
              options={kurumChartOptions}
            />
          </div>
        </section>

        <section
          className="section-card burs-donut-card"
          aria-label="Kategori dağılımı"
        >
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-pie icon-title" />{' '}
                Kategori Dağılımı
              </h2>

              <p>
                Burs türlerine göre öğrenci
                oranları
              </p>
            </div>
          </div>

          <div className="burs-donut-wrap">
            <Doughnut
              data={donutChartData}
              options={donutChartOptions}
            />
          </div>

          <div className="donut-legend">
            {categoryDistribution.map(
              (item, index) => (
                <div
                  key={item.category}
                  className="donut-legend-item"
                >
                  <span
                    className="donut-legend-dot"
                    style={{
                      background:
                        CAT_COLORS[
                          index %
                            CAT_COLORS.length
                        ],
                    }}
                  />

                  <span>
                    {item.category} —{' '}
                    <strong>
                      {fmtCount(
                        item.studentCount,
                      )}
                    </strong>{' '}
                    (%{item.ratio})
                  </span>
                </div>
              ),
            )}
          </div>
        </section>
      </div>

      <section
        className="section-card burs-list-card"
        aria-label="Burs listesi"
      >
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-table-list icon-title" />{' '}
              Burs Listesi
            </h2>

            <p>
              Tüm burs programlarının detaylı
              listesi
            </p>
          </div>

          <button
            type="button"
            className="export-btn"
            onClick={handleExport}
          >
            <i className="fa-solid fa-file-excel" />{' '}
            Excel&apos;e Aktar
          </button>
        </div>

        <div className="burs-filter-panel">
          <div className="filter-field">
            <label htmlFor="filterBursName">
              Burs Adı
            </label>

            <input
              className="form-control"
              type="search"
              id="filterBursName"
              placeholder="Burs adı ara"
              autoComplete="off"
              value={draftName}
              onChange={(e) =>
                setDraftName(
                  e.target.value,
                )
              }
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  applyFilters();
                }
              }}
            />
          </div>

          <div className="filter-field">
            <label htmlFor="filterKurum">
              Kurum
            </label>

            <select
              className="form-control"
              id="filterKurum"
              value={draftKurum}
              onChange={(e) =>
                setDraftKurum(
                  e.target.value,
                )
              }
            >
              <option value="">
                Tüm kurumlar
              </option>

              {kurumOptions.map(
                (kurum) => (
                  <option
                    key={kurum}
                    value={kurum}
                  >
                    {kurum}
                  </option>
                ),
              )}
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="filterKategori">
              Kategori
            </label>

            <select
              className="form-control"
              id="filterKategori"
              value={draftKategori}
              onChange={(e) =>
                setDraftKategori(
                  e.target.value,
                )
              }
            >
              <option value="">
                Tüm kategoriler
              </option>

              {kategoriOptions.map(
                (kategori) => (
                  <option
                    key={kategori}
                    value={kategori}
                  >
                    {kategori}
                  </option>
                ),
              )}
            </select>
          </div>

          <div className="filter-actions">
            <button
              type="button"
              className="filter-apply-btn"
              onClick={applyFilters}
            >
              Tamam
            </button>

            <button
              type="button"
              className="filter-clear-btn"
              onClick={clearFilters}
            >
              Temizle
            </button>
          </div>
        </div>

        <div className="burs-table-wrap">
          <table className="burs-table">
            <thead>
              <tr>
                <th>Burs Adı</th>
                <th>Kategori</th>
                <th>Kurum</th>
                <th>Başlangıç Tarihi</th>
                <th>Bitiş Tarihi</th>
                <th>Burslu Öğrenci</th>
                <th>Toplam Miktar</th>
                <th>İşlem</th>
              </tr>
            </thead>

            <tbody>
              {filteredRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="burs-empty-row"
                  >
                    Kayıt bulunamadı.
                  </td>
                </tr>
              ) : (
                filteredRows.map((b) => (
                  <tr key={b.id}>
                    <td>{b.ad}</td>

                    <td>
                      <CategoryBadge
                        kategori={b.kategori}
                      />
                    </td>

                    <td>{b.kurum}</td>

                    <td>{b.baslangic}</td>

                    <td>{b.bitis}</td>

                    <td>
                      {fmtCount(
                        b.ogrenciSayisi,
                      )}
                    </td>

                    <td>
                      {fmt(
                        b.toplamMiktar,
                      )}
                    </td>

                    <td>
                      <button
                        type="button"
                        className="detail-btn"
                        onClick={() =>
                          setSelectedId(
                            b.id,
                          )
                        }
                      >
                        Detay
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <div
        className={`burs-detail-modal${
          selectedScholarship
            ? ' is-open'
            : ''
        }`}
        aria-hidden={
          selectedScholarship
            ? 'false'
            : 'true'
        }
        onClick={(e) => {
          if (
            e.target ===
            e.currentTarget
          ) {
            setSelectedId(null);
          }
        }}
      >
        {selectedScholarship ? (
          <div
            className="burs-modal-content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="bursModalTitle"
          >
            <div className="burs-modal-header">
              <div className="burs-modal-heading">
                <span className="burs-modal-ico">
                  <i className="fa-solid fa-hand-holding-dollar" />
                </span>

                <div>
                  <h3 id="bursModalTitle">
                    {
                      selectedScholarship.ad
                    }
                  </h3>

                  <div className="burs-modal-meta">
                    <p>
                      {
                        selectedScholarship.kurum
                      }
                    </p>

                    <CategoryBadge
                      kategori={
                        selectedScholarship.kategori
                      }
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="burs-modal-close"
                aria-label="Kapat"
                onClick={() =>
                  setSelectedId(null)
                }
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>

            <div className="burs-modal-body">
              <div className="burs-modal-info">
                <div className="detail-box">
                  <span className="label">
                    Burs Kodu
                  </span>

                  <span className="value">
                    {
                      selectedScholarship.id
                    }
                  </span>
                </div>

                <div className="detail-box">
                  <span className="label">
                    Burslu Öğrenci
                  </span>

                  <span className="value">
                    {fmtCount(
                      selectedScholarship.ogrenciSayisi,
                    )}{' '}
                    kişi
                  </span>
                </div>

                <div className="detail-box">
                  <span className="label">
                    Başlangıç
                  </span>

                  <span className="value">
                    {
                      selectedScholarship.baslangic
                    }
                  </span>
                </div>

                <div className="detail-box">
                  <span className="label">
                    Bitiş
                  </span>

                  <span className="value">
                    {
                      selectedScholarship.bitis
                    }
                  </span>
                </div>

                <div className="detail-box">
                  <span className="label">
                    Aylık Kişi Başı
                  </span>

                  <span className="value">
                    {fmtCount(
                      selectedScholarship.aylikMiktar,
                    )}{' '}
                    ₺
                  </span>
                </div>

                <div className="detail-box detail-box--accent">
                  <span className="label">
                    Toplam Burs Miktarı
                  </span>

                  <span className="value">
                    {fmt(
                      selectedScholarship.toplamMiktar,
                    )}
                  </span>
                </div>

                <div className="detail-box detail-box--text detail-box--full">
                  <span className="label">
                    Açıklama
                  </span>

                  <span className="value">
                    {
                      selectedScholarship.aciklama
                    }
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default Scholarships;