import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

import HeaderYearSelect from '../../components/headers/HeaderYearSelect';

import {
  AYLAR,
  CONSUMPTION_YEARS,
  fmtCurrency,
} from '../../data/consumptionData';

import { getConsumptionDashboard } from '../../services/consumptionApi';

import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import './Consumption.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
);

ChartJS.defaults.color = '#6b7280';
ChartJS.defaults.font.family = 'Helvetica, Arial, sans-serif';

const TEXT_COLOR = '#6b7280';
const GRID_COLOR = 'rgba(0, 0, 0, 0.06)';

function Consumption() {
  const [selectedYear, setSelectedYear] = useState(2026);

  const [dashboardData, setDashboardData] = useState(null);

  const [filteredMonth, setFilteredMonth] = useState('');
  const [draftFilterAy, setDraftFilterAy] = useState('');

  useEffect(() => {
    const fetchConsumptionDashboard = async () => {
      try {
        const data = await getConsumptionDashboard();

        setDashboardData(data);

        console.log('Tüketim dashboard API cevabı:', data);
      } catch (error) {
        console.error('Tüketim dashboard API hatası:', error);
      }
    };

    fetchConsumptionDashboard();
  }, []);

  /*
   * KPI VERİLERİ
   */

  const totalElectricity =
    dashboardData?.totalElectricityConsumption ?? 0;

  const totalWater =
    dashboardData?.totalWaterConsumption ?? 0;

  const totalNaturalGas =
    dashboardData?.totalNaturalGasConsumption ?? 0;

  const totalEstimatedCost =
    dashboardData?.totalEstimatedCost ?? 0;

  /*
   * TÜKETİM TİPİ KARTLARI
   */

  const typeCards = useMemo(
    () => [
      {
        label: 'Elektrik',
        sub: 'Yıllık toplam',
        value: `${totalElectricity.toLocaleString('tr-TR')} kWh`,
        pct: 100,
        color: '#f59e0b',
        icon: 'fa-bolt',
      },
      {
        label: 'Su',
        sub: 'Yıllık toplam',
        value: `${totalWater.toLocaleString('tr-TR')} m³`,
        pct: totalElectricity
          ? Math.min((totalWater / totalElectricity) * 100, 100)
          : 0,
        color: '#06b6d4',
        icon: 'fa-droplet',
      },
      {
        label: 'Doğalgaz',
        sub: 'Yıllık toplam',
        value: `${totalNaturalGas.toLocaleString('tr-TR')} m³`,
        pct: totalElectricity
          ? Math.min((totalNaturalGas / totalElectricity) * 100, 100)
          : 0,
        color: '#6366f1',
        icon: 'fa-fire-flame-simple',
      },
    ],
    [
      totalElectricity,
      totalWater,
      totalNaturalGas,
    ],
  );

  /*
   * AYLIK GRAFİK
   */

  const consumptionByMonth =
    dashboardData?.consumptionByMonth ?? [];

  const monthlyChartData = useMemo(
    () => ({
      labels: consumptionByMonth.map(
        (item) => item.month,
      ),

      datasets: [
        {
          label: 'Elektrik (kWh)',

          data: consumptionByMonth.map(
            (item) => item.electricity,
          ),

          borderColor: '#f59e0b',
          backgroundColor: 'rgba(245,158,11,0.12)',

          fill: true,
          tension: 0.35,
          pointRadius: 3,
          borderWidth: 2.5,

          yAxisID: 'y',
        },

        {
          label: 'Su (m³)',

          data: consumptionByMonth.map(
            (item) => item.water,
          ),

          borderColor: '#06b6d4',
          backgroundColor: 'rgba(6,182,212,0.08)',

          fill: true,
          tension: 0.35,
          pointRadius: 3,
          borderWidth: 2.5,

          yAxisID: 'y1',
        },

        {
          label: 'Doğalgaz (m³)',

          data: consumptionByMonth.map(
            (item) => item.naturalGas,
          ),

          borderColor: '#6366f1',
          backgroundColor: 'rgba(99,102,241,0.08)',

          fill: true,
          tension: 0.35,
          pointRadius: 3,
          borderWidth: 2.5,

          yAxisID: 'y1',
        },
      ],
    }),
    [consumptionByMonth],
  );

  const monthlyChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,

      interaction: {
        mode: 'index',
        intersect: false,
      },

      plugins: {
        legend: {
          position: 'top',

          labels: {
            boxWidth: 12,
            padding: 14,
            color: TEXT_COLOR,
          },
        },
      },

      scales: {
        x: {
          ticks: {
            color: TEXT_COLOR,
            font: {
              size: 11,
            },
          },

          grid: {
            display: false,
          },
        },

        y: {
          type: 'linear',
          position: 'left',
          beginAtZero: true,

          ticks: {
            color: TEXT_COLOR,

            callback(value) {
              return `${Number(value / 1000).toLocaleString(
                'tr-TR',
              )}K`;
            },
          },

          grid: {
            color: GRID_COLOR,
          },

          title: {
            display: true,
            text: 'Elektrik (kWh)',
            color: TEXT_COLOR,

            font: {
              size: 11,
            },
          },
        },

        y1: {
          type: 'linear',
          position: 'right',
          beginAtZero: true,

          grid: {
            drawOnChartArea: false,
          },

          ticks: {
            color: TEXT_COLOR,

            callback(value) {
              return Number(value).toLocaleString('tr-TR');
            },
          },

          title: {
            display: true,
            text: 'Su / Gaz (m³)',
            color: TEXT_COLOR,

            font: {
              size: 11,
            },
          },
        },
      },
    }),
    [],
  );

  /*
   * TABLO
   */

  const monthlyConsumptionTable =
    dashboardData?.monthlyConsumptionTable ?? [];

  const filteredTableRows = useMemo(() => {
    if (!filteredMonth) {
      return monthlyConsumptionTable;
    }

    return monthlyConsumptionTable.filter(
      (item) => item.month === filteredMonth,
    );
  }, [
    monthlyConsumptionTable,
    filteredMonth,
  ]);

  /*
   * YIL
   *
   * Backend endpointinde henüz yıl parametresi yok.
   * Bu nedenle seçim görsel olarak korunuyor.
   */

  const handleYearChange = useCallback((event) => {
    setSelectedYear(Number(event.target.value));

    setFilteredMonth('');
    setDraftFilterAy('');
  }, []);

  /*
   * AY FİLTRESİ
   */

  function applyFilter() {
    setFilteredMonth(draftFilterAy);
  }

  function clearFilter() {
    setDraftFilterAy('');
    setFilteredMonth('');
  }

  /*
   * EXCEL / CSV
   *
   * Backend export endpointi olmadığı için
   * API'den gelen tablo verisi frontend'de
   * dışa aktarılıyor.
   */

  function handleExport() {
    const rows = [
      [
        'Ay',
        'Elektrik (kWh)',
        'Su (m³)',
        'Doğalgaz (m³)',
        'Tahmini Maliyet (₺)',
      ],

      ...filteredTableRows.map((item) => [
        item.month,
        item.electricityKwh,
        item.waterM3,
        item.naturalGasM3,
        item.estimatedCost,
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

    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');

    link.href = url;

    link.download =
      `tuketim-verileri-${selectedYear}.csv`;

    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="consumption-module">

      <HeaderYearSelect
        value={selectedYear}
        options={CONSUMPTION_YEARS}
        onChange={handleYearChange}
      />

      {/* KPI KARTLARI */}

      <section
        className="kpi-grid"
        aria-label="Tüketim özetleri"
      >
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">
              Elektrik Tüketimi
            </span>

            <div className="kpi-icon icon-amber">
              <i className="fa-solid fa-bolt" />
            </div>
          </div>

          <div className="kpi-body">
            <h3 className="kpi-value">
              {totalElectricity.toLocaleString(
                'tr-TR',
              )}{' '}
              kWh
            </h3>

            <div className="kpi-subtext">
              <span>
                {selectedYear} yılı toplamı
              </span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">
              Su Tüketimi
            </span>

            <div className="kpi-icon icon-cyan">
              <i className="fa-solid fa-droplet" />
            </div>
          </div>

          <div className="kpi-body">
            <h3 className="kpi-value">
              {totalWater.toLocaleString(
                'tr-TR',
              )}{' '}
              m³
            </h3>

            <div className="kpi-subtext">
              <span>
                {selectedYear} yılı toplamı
              </span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">
              Doğalgaz Tüketimi
            </span>

            <div className="kpi-icon icon-indigo">
              <i className="fa-solid fa-fire-flame-simple" />
            </div>
          </div>

          <div className="kpi-body">
            <h3 className="kpi-value">
              {totalNaturalGas.toLocaleString(
                'tr-TR',
              )}{' '}
              m³
            </h3>

            <div className="kpi-subtext">
              <span>
                {selectedYear} yılı toplamı
              </span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">
              Tahmini Maliyet
            </span>

            <div className="kpi-icon icon-emerald">
              <i className="fa-solid fa-coins" />
            </div>
          </div>

          <div className="kpi-body">
            <h3 className="kpi-value">
              {fmtCurrency(
                Math.round(totalEstimatedCost),
              )}
            </h3>

            <div className="kpi-subtext">
              <span>
                Yıllık tahmini gider
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* TÜKETİM KARTLARI */}

      <div className="tuketim-type-row">
        {typeCards.map((card) => (
          <div
            key={card.label}
            className="tuketim-type-card"
            style={{
              '--tk-color': card.color,
            }}
          >
            <div className="tuketim-type-head">
              <span
                className="tuketim-type-ico"
                style={{
                  background: `${card.color}22`,
                  color: card.color,
                }}
              >
                <i
                  className={`fa-solid ${card.icon}`}
                />
              </span>

              <div>
                <h3 className="tuketim-type-title">
                  {card.label}
                </h3>

                <p className="tuketim-type-sub">
                  {card.sub}
                </p>
              </div>
            </div>

            <p className="tuketim-type-value">
              {card.value}
            </p>

            <div className="tuketim-progress-track">
              <div
                className="tuketim-progress-bar"
                style={{
                  width: `${card.pct}%`,
                  background: card.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* AYLIK GRAFİK */}

      <section
        className="section-card"
        aria-label="Aylık tüketim grafiği"
      >
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-chart-line icon-title" />{' '}
              Aylara Göre Tüketim
            </h2>

            <p>
              Elektrik, su ve doğalgazın aylık
              karşılaştırması
            </p>
          </div>
        </div>

        <div className="chart-wrap chart-wide">
          <Line
            data={monthlyChartData}
            options={monthlyChartOptions}
          />
        </div>
      </section>

      {/* AYLIK TABLO */}

      <section
        className="section-card"
        aria-label="Aylık tüketim tablosu"
      >
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-table-list icon-title" />{' '}
              Aylık Tüketim Tablosu
            </h2>

            <p>
              Seçili yıla ait aylık elektrik, su
              ve doğalgaz değerleri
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

        {/* FİLTRE */}

        <div className="tuketim-filter-panel">
          <div className="filter-field">
            <label htmlFor="filterAy">
              Ay
            </label>

            <select
              className="form-control"
              id="filterAy"
              value={draftFilterAy}
              onChange={(event) =>
                setDraftFilterAy(
                  event.target.value,
                )
              }
            >
              <option value="">
                Tüm aylar
              </option>

              {AYLAR.map((ay) => (
                <option
                  key={ay}
                  value={ay}
                >
                  {ay}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-actions">
            <button
              type="button"
              className="filter-apply-btn"
              onClick={applyFilter}
            >
              Tamam
            </button>

            <button
              type="button"
              className="filter-clear-btn"
              onClick={clearFilter}
            >
              Temizle
            </button>
          </div>
        </div>

        {/* TABLO */}

        <div className="tuketim-table-wrap">
          <table className="tuketim-table">
            <thead>
              <tr>
                <th>
                  Ay
                </th>

                <th className="num">
                  Elektrik (kWh)
                </th>

                <th className="num">
                  Su (m³)
                </th>

                <th className="num">
                  Doğalgaz (m³)
                </th>

                <th className="num">
                  Tahmini Maliyet
                </th>
              </tr>
            </thead>

            <tbody>
              {!filteredTableRows.length ? (
                <tr>
                  <td
                    colSpan={5}
                    style={{
                      textAlign: 'center',
                      padding: '28px',
                      color:
                        'var(--text-muted)',
                    }}
                  >
                    Kayıt bulunamadı.
                  </td>
                </tr>
              ) : (
                filteredTableRows.map(
                  (item) => (
                    <tr key={item.month}>
                      <td>
                        <strong>
                          {item.month}
                        </strong>
                      </td>

                      <td className="num">
                        {Number(
                          item.electricityKwh ??
                            0,
                        ).toLocaleString(
                          'tr-TR',
                        )}
                      </td>

                      <td className="num">
                        {Number(
                          item.waterM3 ?? 0,
                        ).toLocaleString(
                          'tr-TR',
                        )}
                      </td>

                      <td className="num">
                        {Number(
                          item.naturalGasM3 ??
                            0,
                        ).toLocaleString(
                          'tr-TR',
                        )}
                      </td>

                      <td className="num">
                        {fmtCurrency(
                          Math.round(
                            item.estimatedCost ??
                              0,
                          ),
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

export default Consumption;