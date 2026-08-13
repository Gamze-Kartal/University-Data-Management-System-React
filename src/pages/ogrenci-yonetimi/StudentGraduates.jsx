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
  fmt,
  LEVEL_COLORS,
} from '../../data/studentGraduatesData';

import {
  getGraduateSummary,
  getGraduateLevelOfEducation,
  getGraduateLastThreeYears,
  getGraduateByFaculty,
} from '../../services/graduateApi';

import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import './StudentGraduates.css';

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

const DEFAULT_LEVELS = [
  'Ön Lisans',
  'Lisans',
  'Yüksek Lisans',
  'Doktora',
];

const FALLBACK_COLORS = {
  'Ön Lisans': '#06b6d4',
  Lisans: '#6366f1',
  'Yüksek Lisans': '#f59e0b',
  Doktora: '#10b981',
};

function StudentGraduates() {
  const [summaryData, setSummaryData] = useState(null);
  const [levelData, setLevelData] = useState([]);
  const [lastThreeYearData, setLastThreeYearData] = useState([]);
  const [facultyData, setFacultyData] = useState([]);

  useEffect(() => {
    const fetchGraduateData = async () => {
      try {
        const [
          summary,
          levels,
          lastThreeYears,
          faculties,
        ] = await Promise.all([
          getGraduateSummary(),
          getGraduateLevelOfEducation(),
          getGraduateLastThreeYears(),
          getGraduateByFaculty(),
        ]);

        setSummaryData(summary);
        setLevelData(levels ?? []);
        setLastThreeYearData(lastThreeYears ?? []);
        setFacultyData(faculties ?? []);

        console.log('Mezun özet API cevabı:', summary);
        console.log('Mezun eğitim seviyesi API cevabı:', levels);
        console.log('Son 3 yıl mezun API cevabı:', lastThreeYears);
        console.log('Fakülte mezun API cevabı:', faculties);
      } catch (error) {
        console.error('Mezun API hatası:', error);
      }
    };

    fetchGraduateData();
  }, []);

  /*
   * KPI'LAR
   */

  const totalGraduateCount =
    summaryData?.totalGraduateCount ?? 0;

  const totalDoctorateGraduateCount =
    summaryData?.totalDoctorateGraduateCount ?? 0;

  const last3YearsTotalGraduateCount =
    summaryData?.last3YearsTotalGraduateCount ?? 0;

  const thisYearGraduateCount =
    summaryData?.thisYearGraduateCount ?? 0;

  /*
   * EĞİTİM SEVİYESİ
   */

  const levels = useMemo(() => {
    const apiLevels = levelData.map(
      (item) => item.levelOfEducation,
    );

    return apiLevels.length
      ? apiLevels
      : DEFAULT_LEVELS;
  }, [levelData]);

  const levelTotals = useMemo(() => {
    const map = {};

    levels.forEach((level) => {
      map[level] = 0;
    });

    levelData.forEach((item) => {
      map[item.levelOfEducation] =
        item.studentCount ?? 0;
    });

    return map;
  }, [levelData, levels]);

  /*
   * SON 3 YIL
   */

  const graduateYears = useMemo(() => {
    return [
      ...new Set(
        lastThreeYearData.map(
          (item) => item.year,
        ),
      ),
    ].sort((a, b) => a - b);
  }, [lastThreeYearData]);

  const yearlyByLevel = useMemo(() => {
    const result = {};

    graduateYears.forEach((year) => {
      result[year] = {};

      levels.forEach((level) => {
        result[year][level] = 0;
      });
    });

    lastThreeYearData.forEach((item) => {
      if (!result[item.year]) {
        result[item.year] = {};
      }

      result[item.year][item.levelOfEducation] =
        item.studentCount ?? 0;
    });

    return result;
  }, [
    graduateYears,
    levels,
    lastThreeYearData,
  ]);

  const son3ChartData = useMemo(
    () => ({
      labels: graduateYears.map(String),

      datasets: levels.map((level) => ({
        label: level,

        data: graduateYears.map(
          (year) =>
            yearlyByLevel[year]?.[level] ?? 0,
        ),

        backgroundColor:
          LEVEL_COLORS[level] ??
          FALLBACK_COLORS[level] ??
          '#94a3b8',

        borderRadius: 4,
        borderSkipped: false,
      })),
    }),
    [
      graduateYears,
      levels,
      yearlyByLevel,
    ],
  );

  const son3ChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,

      plugins: {
        legend: {
          position: 'top',

          labels: {
            boxWidth: 12,
            padding: 12,
            color: TEXT_COLOR,
          },
        },
      },

      scales: {
        x: {
          stacked: true,

          ticks: {
            color: TEXT_COLOR,
          },

          grid: {
            display: false,
          },
        },

        y: {
          stacked: true,
          beginAtZero: true,

          ticks: {
            color: TEXT_COLOR,

            callback(value) {
              return Number(value).toLocaleString(
                'tr-TR',
              );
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

  /*
   * DERECE DAĞILIMI
   */

  const dereceChartData = useMemo(
    () => ({
      labels: levels,

      datasets: [
        {
          data: levels.map(
            (level) =>
              levelTotals[level] ?? 0,
          ),

          backgroundColor: levels.map(
            (level) =>
              LEVEL_COLORS[level] ??
              FALLBACK_COLORS[level] ??
              '#94a3b8',
          ),

          borderWidth: 0,
          hoverOffset: 6,
        },
      ],
    }),
    [levels, levelTotals],
  );

  const dereceChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '60%',

      plugins: {
        legend: {
          position: 'bottom',

          labels: {
            boxWidth: 12,
            padding: 14,
            color: TEXT_COLOR,
          },
        },
      },
    }),
    [],
  );

  /*
   * FAKÜLTE TABLOSU
   *
   * API her fakülte-yıl kaydını ayrı satır
   * döndürdüğü için burada fakülte bazında
   * birleştiriyoruz.
   */

  const facultyYears = useMemo(() => {
    const years = [
      ...new Set([
        ...graduateYears,
        ...facultyData.map(
          (item) => item.year,
        ),
      ]),
    ]
      .filter(Boolean)
      .sort((a, b) => a - b);

    return years.slice(-3);
  }, [
    facultyData,
    graduateYears,
  ]);

  const facultyRows = useMemo(() => {
    const map = {};

    facultyData.forEach((item) => {
      const facultyName =
        item.facultyName;

      if (!map[facultyName]) {
        map[facultyName] = {
          facultyName,
          years: {},
          total:
            item.totalStudentCountByFaculty ??
            0,
          doctorate:
            item.doctorateStudentCount ??
            0,
        };
      }

      map[facultyName].years[item.year] =
        item.studentCountByYear ?? 0;

      /*
       * Aynı fakülte birden fazla yıl
       * dönerse toplam ve doktora alanlarının
       * son geçerli değerini koruyoruz.
       */
      if (
        item.totalStudentCountByFaculty !=
        null
      ) {
        map[facultyName].total =
          item.totalStudentCountByFaculty;
      }

      if (
        item.doctorateStudentCount != null
      ) {
        map[facultyName].doctorate =
          item.doctorateStudentCount;
      }
    });

    return Object.values(map);
  }, [facultyData]);

  /*
   * EXCEL
   *
   * Swagger'da export endpointi olmadığı için
   * API'den gelen tablo verisini frontend'de
   * CSV olarak dışa aktarıyoruz.
   */

  const handleExport = () => {
    const rows = [
      [
        'Fakülte',
        ...facultyYears.map(String),
        'Toplam',
        'Doktora',
      ],

      ...facultyRows.map((faculty) => [
        faculty.facultyName,

        ...facultyYears.map(
          (year) =>
            faculty.years[year] ?? 0,
        ),

        faculty.total,
        faculty.doctorate,
      ]),
    ];

    const bom = '\uFEFF';

    const csv = rows
      .map((row) =>
        row
          .map(
            (cell) =>
              `"${String(cell).replace(
                /"/g,
                '""',
              )}"`,
          )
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
    link.download = 'mezun-verileri.csv';

    link.click();

    URL.revokeObjectURL(url);
  };

  const yearRangeText =
    graduateYears.length > 1
      ? `${graduateYears[0]}–${
          graduateYears[
            graduateYears.length - 1
          ]
        }`
      : graduateYears.length === 1
        ? String(graduateYears[0])
        : 'Son 3 yıl';

  return (
    <div className="mezun-module">

      {/* KPI KARTLARI */}

      <section
        className="kpi-grid"
        aria-label="Mezun özetleri"
      >
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">
              Toplam Mezun
            </span>

            <div className="kpi-icon icon-indigo">
              <i className="fa-solid fa-user-graduate" />
            </div>
          </div>

          <div className="kpi-body">
            <h3 className="kpi-value">
              {fmt(totalGraduateCount)}
            </h3>

            <div className="kpi-subtext">
              <span>
                Tüm yıllar toplamı
              </span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">
              Doktora Mezunu
            </span>

            <div className="kpi-icon icon-amber">
              <i className="fa-solid fa-graduation-cap" />
            </div>
          </div>

          <div className="kpi-body">
            <h3 className="kpi-value">
              {fmt(
                totalDoctorateGraduateCount,
              )}
            </h3>

            <div className="kpi-subtext">
              <span>
                Toplam doktora mezunu
              </span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">
              Son 3 Yıl Mezun
            </span>

            <div className="kpi-icon icon-emerald">
              <i className="fa-solid fa-calendar-check" />
            </div>
          </div>

          <div className="kpi-body">
            <h3 className="kpi-value">
              {fmt(
                last3YearsTotalGraduateCount,
              )}
            </h3>

            <div className="kpi-subtext">
              <span>
                {yearRangeText}
              </span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">
              Bu Yıl Mezun
            </span>

            <div className="kpi-icon icon-cyan">
              <i className="fa-solid fa-chart-line" />
            </div>
          </div>

          <div className="kpi-body">
            <h3 className="kpi-value">
              {fmt(
                thisYearGraduateCount,
              )}
            </h3>

            <div className="kpi-subtext">
              <span>
                Güncel yıl
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* EĞİTİM SEVİYESİ KARTLARI */}

      <div className="mezun-level-row">
        {levels.map((level) => {
          const count =
            levelTotals[level] ?? 0;

          const color =
            LEVEL_COLORS[level] ??
            FALLBACK_COLORS[level] ??
            '#94a3b8';

          const totalForRatio =
            levelData.reduce(
              (sum, item) =>
                sum +
                Number(
                  item.studentCount ?? 0,
                ),
              0,
            );

          const ratio =
            totalForRatio > 0
              ? Math.round(
                  (count /
                    totalForRatio) *
                    100,
                )
              : 0;

          return (
            <div
              key={level}
              className="mezun-level-card"
              style={{
                '--mz-color': color,
              }}
            >
              <div className="mezun-level-head">
                <span
                  className="mezun-level-ico"
                  style={{
                    background:
                      `${color}22`,
                    color,
                  }}
                >
                  <i className="fa-solid fa-graduation-cap" />
                </span>

                <div>
                  <h3 className="mezun-level-title">
                    {level}
                  </h3>

                  <p className="mezun-level-sub">
                    Toplam · %{ratio}
                  </p>
                </div>
              </div>

              <p className="mezun-level-value">
                {fmt(count)}
              </p>

              <div className="mezun-progress-track">
                <div
                  className="mezun-progress-bar"
                  style={{
                    width: `${ratio}%`,
                    background: color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* GRAFİKLER */}

      <div className="mezun-charts-row">
        <section
          className="section-card"
          aria-label="Son 3 yıl mezun grafiği"
        >
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-column icon-title" />{' '}
                Son 3 Yıl Mezun Sayısı
              </h2>

              <p>
                Yıllara ve dereceye göre
                mezun dağılımı
              </p>
            </div>
          </div>

          <div className="chart-wrap chart-tall">
            <Bar
              data={son3ChartData}
              options={son3ChartOptions}
            />
          </div>
        </section>

        <section
          className="section-card"
          aria-label="Derece dağılımı"
        >
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-pie icon-title" />{' '}
                Derece Dağılımı
              </h2>

              <p>
                Eğitim seviyesine göre mezun
                dağılımı
              </p>
            </div>
          </div>

          <div className="chart-wrap chart-tall">
            <Doughnut
              data={dereceChartData}
              options={dereceChartOptions}
            />
          </div>
        </section>
      </div>

      {/* FAKÜLTE TABLOSU */}

      <section
        className="section-card"
        aria-label="Fakülte mezun tablosu"
      >
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-table-list icon-title" />{' '}
              Fakülteye Göre Mezunlar
            </h2>

            <p>
              Son yıllarda fakültelere göre
              mezun sayıları
            </p>
          </div>

          <button
            type="button"
            className="export-btn"
            onClick={handleExport}
          >
            <i className="fa-solid fa-file-excel" />{' '}
            Excel
          </button>
        </div>

        <div className="mezun-table-wrap">
          <table className="mezun-table">
            <thead>
              <tr>
                <th>
                  Fakülte
                </th>

                {facultyYears.map(
                  (year) => (
                    <th
                      key={year}
                      className="num"
                    >
                      {year}
                    </th>
                  ),
                )}

                <th className="num">
                  Toplam
                </th>

                <th className="num">
                  Doktora
                </th>
              </tr>
            </thead>

            <tbody>
              {!facultyRows.length ? (
                <tr>
                  <td
                    colSpan={
                      facultyYears.length +
                      3
                    }
                    style={{
                      textAlign: 'center',
                      padding: 28,
                    }}
                  >
                    Kayıt bulunamadı.
                  </td>
                </tr>
              ) : (
                facultyRows.map(
                  (faculty) => (
                    <tr
                      key={
                        faculty.facultyName
                      }
                    >
                      <td>
                        <strong>
                          {
                            faculty.facultyName
                          }
                        </strong>
                      </td>

                      {facultyYears.map(
                        (year) => (
                          <td
                            key={year}
                            className="num"
                          >
                            {fmt(
                              faculty.years[
                                year
                              ] ?? 0,
                            )}
                          </td>
                        ),
                      )}

                      <td className="num">
                        <strong>
                          {fmt(
                            faculty.total,
                          )}
                        </strong>
                      </td>

                      <td className="num">
                        {fmt(
                          faculty.doctorate,
                        )}
                      </td>
                    </tr>
                  ),
                )
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default StudentGraduates;