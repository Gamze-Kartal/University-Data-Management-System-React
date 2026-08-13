import { useEffect, useMemo, useState } from 'react';
import {
  ArcElement,
  Chart as ChartJS,
  Legend,
  Tooltip,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

import {
  CAMPUS_PALETTE,
  fmt,
  pctClass,
} from '../../data/dormitoriesData';

import { getDormitoryDashboard } from '../../services/dormitoryApi';

import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import './Dormitories.css';

ChartJS.register(ArcElement, Tooltip, Legend);

ChartJS.defaults.color = '#6b7280';
ChartJS.defaults.font.family = 'Helvetica, Arial, sans-serif';

function Dormitories() {
  const [dashboardData, setDashboardData] = useState(null);
  const [activeKampus, setActiveKampus] = useState('');

  useEffect(() => {
    const fetchDormitoryDashboard = async () => {
      try {
        const data = await getDormitoryDashboard();

        setDashboardData(data);

        console.log('Yurt dashboard API cevabı:', data);
      } catch (error) {
        console.error('Yurt dashboard API hatası:', error);
      }
    };

    fetchDormitoryDashboard();
  }, []);

  /*
   * KPI VERİLERİ
   */

  const totalDormitoryCount =
    dashboardData?.totalDormitoryCount ?? 0;

  const totalCapacity =
    dashboardData?.totalCapacity ?? 0;

  const occupiedCapacity =
    dashboardData?.occupiedCapacity ?? 0;

  const emptyCapacity =
    dashboardData?.emptyCapacity ?? 0;

  const generalOccupancyRate =
    dashboardData?.generalOccupancyRate ?? 0;

  const occupiedCapacityRate =
    dashboardData?.occupiedCapacityRate ?? 0;

  const emptyCapacityRate =
    dashboardData?.emptyCapacityRate ?? 0;

  /*
   * YURT LİSTESİ
   */

  const dormitoryList =
    dashboardData?.dormitoryList ?? [];

  /*
   * KAMPÜS DOLULUK VERİLERİ
   */

  const occupancyByCampus =
    dashboardData?.occupancyByCampus ?? [];

  const kampusLabels = useMemo(
    () =>
      occupancyByCampus.map(
        (item) => item.campusName,
      ),
    [occupancyByCampus],
  );

  const kampusPct = useMemo(
    () =>
      occupancyByCampus.map(
        (item) => item.occupancyRate,
      ),
    [occupancyByCampus],
  );

  /*
   * KAMPÜS FİLTRE SEÇENEKLERİ
   */

  const kampusOptions = useMemo(
    () => [
      ...new Set(
        dormitoryList.map(
          (item) => item.campusName,
        ),
      ),
    ],
    [dormitoryList],
  );

  /*
   * TABLO FİLTRESİ
   */

  const filteredRows = useMemo(() => {
    if (!activeKampus) {
      return dormitoryList;
    }

    return dormitoryList.filter(
      (item) =>
        item.campusName === activeKampus,
    );
  }, [dormitoryList, activeKampus]);

  /*
   * DONUT GRAFİĞİ
   */

  const donutChartData = useMemo(
    () => ({
      labels: kampusLabels,

      datasets: [
        {
          data: kampusPct,

          backgroundColor: kampusLabels.map(
            (_, index) => {
              const color =
                CAMPUS_PALETTE[
                  index % CAMPUS_PALETTE.length
                ];

              return `${color}cc`;
            },
          ),

          borderWidth: 0,
          hoverOffset: 8,
        },
      ],
    }),
    [kampusLabels, kampusPct],
  );

  const donutChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '70%',

      plugins: {
        legend: {
          display: false,
        },

        tooltip: {
          callbacks: {
            label(context) {
              const campusName =
                kampusLabels[
                  context.dataIndex
                ];

              const occupancyRate =
                kampusPct[
                  context.dataIndex
                ];

              return ` ${campusName}: %${Number(
                occupancyRate,
              ).toLocaleString('tr-TR')} doluluk`;
            },
          },
        },
      },
    }),
    [kampusLabels, kampusPct],
  );

  /*
   * EXCEL / CSV
   *
   * Backend export endpointi olmadığı için
   * API'den gelen mevcut tablo verisini
   * frontend tarafında dışa aktarıyoruz.
   */

  function handleExport() {
    const rows = [
      [
        'Yurt Adı',
        'Kampüs',
        'Kapasite',
        'Dolu',
        'Boş',
        'Doluluk %',
      ],

      ...filteredRows.map((item) => [
        item.dormitoryName,
        item.campusName,
        item.capacity,
        item.occupied,
        item.empty,
        item.occupancyRate,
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
    link.download = 'yurt-verileri.csv';

    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="dormitory-module">
      {/* KPI KARTLARI */}

      <section
        className="kpi-grid"
        aria-label="Yurt istatistikleri"
      >
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">
              Toplam Yurt Sayısı
            </span>

            <div className="kpi-icon icon-indigo">
              <i className="fa-solid fa-building" />
            </div>
          </div>

          <div className="kpi-body">
            <h3 className="kpi-value">
              {totalDormitoryCount}
            </h3>

            <div className="kpi-subtext">
              <span>
                Aktif yurt binası
              </span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">
              Toplam Kapasite
            </span>

            <div className="kpi-icon icon-cyan">
              <i className="fa-solid fa-bed" />
            </div>
          </div>

          <div className="kpi-body">
            <h3 className="kpi-value">
              {fmt(totalCapacity)}
            </h3>

            <div className="kpi-subtext">
              <span>
                Toplam yatak kapasitesi
              </span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">
              Dolu Kontenjan
            </span>

            <div className="kpi-icon icon-emerald">
              <i className="fa-solid fa-user-check" />
            </div>
          </div>

          <div className="kpi-body">
            <h3 className="kpi-value">
              {fmt(occupiedCapacity)}
            </h3>

            <div className="kpi-subtext">
              <span>
                %
                {Number(
                  occupiedCapacityRate,
                ).toLocaleString('tr-TR')}{' '}
                doluluk oranı
              </span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">
              Boş Kontenjan
            </span>

            <div className="kpi-icon icon-amber">
              <i className="fa-solid fa-door-open" />
            </div>
          </div>

          <div className="kpi-body">
            <h3 className="kpi-value">
              {fmt(emptyCapacity)}
            </h3>

            <div className="kpi-subtext">
              <span>
                %
                {Number(
                  emptyCapacityRate,
                ).toLocaleString('tr-TR')}{' '}
                boşluk oranı
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="yurt-main-row">
        {/* KAMPÜS DOLULUK GRAFİĞİ */}

        <section
          className="section-card yurt-donut-card"
          aria-label="Kampüs doluluk oranları"
        >
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-pie icon-title" />{' '}
                Kampüse Göre Doluluk
              </h2>

              <p>
                Her kampüsteki yurtların
                toplam doluluk oranı
              </p>
            </div>
          </div>

          <div className="campus-donut-wrap">
            <Doughnut
              data={donutChartData}
              options={donutChartOptions}
              className="yurt-donut-canvas"
            />

            <div className="donut-center-label">
              <span className="donut-center-value">
                %
                {Number(
                  generalOccupancyRate,
                ).toLocaleString('tr-TR')}
              </span>

              <span className="donut-center-sub">
                Genel Doluluk
              </span>
            </div>
          </div>

          <div className="campus-legend">
            {kampusLabels.map(
              (label, index) => (
                <div
                  key={label}
                  className="campus-legend-item"
                >
                  <span
                    className="campus-legend-dot"
                    style={{
                      background:
                        CAMPUS_PALETTE[
                          index %
                            CAMPUS_PALETTE.length
                        ],
                    }}
                  />

                  <span className="campus-legend-name">
                    {label}
                  </span>

                  <span className="campus-legend-pct">
                    %
                    {Number(
                      kampusPct[index],
                    ).toLocaleString(
                      'tr-TR',
                    )}
                  </span>
                </div>
              ),
            )}
          </div>
        </section>

        {/* YURT TABLOSU */}

        <section
          className="section-card yurt-table-card"
          aria-label="Yurt listesi"
        >
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-table-list icon-title" />{' '}
                Yurt Listesi
              </h2>

              <p>
                Tüm yurtların kapasite ve
                doluluk detayları
              </p>
            </div>

            <div className="yurt-header-actions">
              <select
                className="form-control"
                id="filterKampus"
                style={{
                  minWidth: '160px',
                }}
                value={activeKampus}
                onChange={(event) =>
                  setActiveKampus(
                    event.target.value,
                  )
                }
              >
                <option value="">
                  Tüm Kampüsler
                </option>

                {kampusOptions.map(
                  (kampus) => (
                    <option
                      key={kampus}
                      value={kampus}
                    >
                      {kampus}
                    </option>
                  ),
                )}
              </select>

              <button
                type="button"
                className="export-btn"
                onClick={handleExport}
              >
                <i className="fa-solid fa-file-excel" />{' '}
                Excel
              </button>
            </div>
          </div>

          <div className="yurt-table-wrap">
            <table className="yurt-table">
              <thead>
                <tr>
                  <th className="col-yurt-ad">
                    Yurt Adı
                  </th>

                  <th className="col-kampus">
                    Kampüs
                  </th>

                  <th className="col-kapasite">
                    Kapasite
                  </th>

                  <th className="col-dolu">
                    Dolu
                  </th>

                  <th className="col-bos">
                    Boş
                  </th>

                  <th className="col-oran">
                    Doluluk
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredRows.length ===
                0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="yurt-empty-row"
                    >
                      Kayıt bulunamadı.
                    </td>
                  </tr>
                ) : (
                  filteredRows.map(
                    (item) => {
                      const occupancyRate =
                        Number(
                          item.occupancyRate ??
                            0,
                        );

                      const cls =
                        pctClass(
                          occupancyRate,
                        );

                      return (
                        <tr
                          key={`${item.dormitoryName}-${item.campusName}`}
                        >
                          <td className="col-yurt-ad">
                            <span className="yurt-name">
                              {
                                item.dormitoryName
                              }
                            </span>
                          </td>

                          <td className="col-kampus">
                            <span className="kampus-badge">
                              {
                                item.campusName
                              }
                            </span>
                          </td>

                          <td className="col-kapasite">
                            {fmt(
                              item.capacity ??
                                0,
                            )}
                          </td>

                          <td className="col-dolu">
                            {fmt(
                              item.occupied ??
                                0,
                            )}
                          </td>

                          <td className="col-bos">
                            {fmt(
                              item.empty ??
                                0,
                            )}
                          </td>

                          <td className="col-oran">
                            <div className="oran-wrap">
                              <div className="oran-track">
                                <div
                                  className={`oran-bar ${cls}`}
                                  style={{
                                    width: `${Math.min(
                                      occupancyRate,
                                      100,
                                    )}%`,
                                  }}
                                />
                              </div>

                              <span className="oran-label">
                                %
                                {occupancyRate.toLocaleString(
                                  'tr-TR',
                                )}
                              </span>
                            </div>
                          </td>
                        </tr>
                      );
                    },
                  )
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