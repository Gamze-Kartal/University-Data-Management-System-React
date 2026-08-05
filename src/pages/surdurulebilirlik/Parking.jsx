import { useMemo } from 'react';
import {
  ArcElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import { Doughnut, Line } from 'react-chartjs-2';
import {
  fmt,
  fmtCurrency,
  getOccupancyBarClass,
  getOccupancyPct,
  getParkingKpis,
  getTypeCardValues,
  MONTHS,
  monthlyCikis,
  monthlyGiris,
  parkingLots,
  TYPE_CARD_CONFIG,
} from '../../data/parkingData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import './Parking.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  ArcElement,
  Tooltip,
  Legend,
);

ChartJS.defaults.color = '#6b7280';
ChartJS.defaults.font.family = 'Helvetica, Arial, sans-serif';

const TEXT_COLOR = '#6b7280';
const GRID_COLOR = 'rgba(0, 0, 0, 0.06)';

/**
 * Otopark Verileri — kaynak: otopark.html + otopark.js
 */
function Parking() {
  const kpis = useMemo(() => getParkingKpis(), []);
  const typeCardValues = useMemo(() => getTypeCardValues(kpis), [kpis]);

  const trafficChartData = useMemo(
    () => ({
      labels: MONTHS,
      datasets: [
        {
          label: 'Giriş',
          data: monthlyGiris,
          borderColor: '#10b981',
          backgroundColor: 'rgba(16,185,129,0.12)',
          fill: true,
          tension: 0.35,
          pointRadius: 3,
          borderWidth: 2.5,
        },
        {
          label: 'Çıkış',
          data: monthlyCikis,
          borderColor: '#6366f1',
          backgroundColor: 'rgba(99,102,241,0.08)',
          fill: true,
          tension: 0.35,
          pointRadius: 3,
          borderWidth: 2.5,
        },
      ],
    }),
    [],
  );

  const trafficChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: { boxWidth: 12, padding: 14, color: TEXT_COLOR },
        },
      },
      scales: {
        x: {
          ticks: { color: TEXT_COLOR, font: { size: 11 } },
          grid: { display: false },
        },
        y: {
          beginAtZero: true,
          ticks: {
            color: TEXT_COLOR,
            callback: (v) => `${v / 1000}K`,
          },
          grid: { color: GRID_COLOR },
        },
      },
    }),
    [],
  );

  const passChartData = useMemo(
    () => ({
      labels: ['Ücretli', 'Ücretsiz'],
      datasets: [
        {
          data: [kpis.todayUcretli, kpis.todayUcretsiz],
          backgroundColor: ['#10b981', '#06b6d4'],
          borderWidth: 0,
        },
      ],
    }),
    [kpis.todayUcretli, kpis.todayUcretsiz],
  );

  const passChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '62%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { boxWidth: 12, padding: 14, color: TEXT_COLOR },
        },
        tooltip: {
          callbacks: {
            label(ctx) {
              const total = kpis.todayGiris || 1;
              const pct = ((ctx.parsed / total) * 100).toFixed(1);
              return ` ${ctx.label}: ${ctx.parsed.toLocaleString('tr-TR')} (%${pct})`;
            },
          },
        },
      },
    }),
    [kpis.todayGiris],
  );

  const handleExport = () => {
    const rows = [
      [
        'Otopark Adı',
        'Kapasite',
        'Giriş',
        'Çıkış',
        'Ücretsiz',
        'Gelir (₺)',
        'Dolu',
        'Doluluk %',
      ],
      ...parkingLots.map((o) => [
        o.ad,
        o.kapasite,
        o.giris,
        o.cikis,
        o.ucretsiz,
        o.gelir,
        o.dolu,
        `${getOccupancyPct(o)}%`,
      ]),
    ];
    const bom = '\uFEFF';
    const csv = rows
      .map((row) => row.map((cell) => `"${cell}"`).join(','))
      .join('\n');
    const blob = new Blob([bom + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'otopark-verileri.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="parking-module">
      <section className="kpi-grid" aria-label="Otopark özetleri">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Giriş Sayısı</span>
            <div className="kpi-icon icon-emerald">
              <i className="fa-solid fa-arrow-right-to-bracket" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.todayGiris)}</h3>
            <div className="kpi-subtext">
              <span>Bugünkü toplam giriş</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Çıkış Sayısı</span>
            <div className="kpi-icon icon-indigo">
              <i className="fa-solid fa-arrow-right-from-bracket" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.todayCikis)}</h3>
            <div className="kpi-subtext">
              <span>Bugünkü toplam çıkış</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Otopark Geliri</span>
            <div className="kpi-icon icon-amber">
              <i className="fa-solid fa-coins" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmtCurrency(kpis.todayGelir)}</h3>
            <div className="kpi-subtext">
              <span>Bugünkü tahsilat</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Ücretsiz Geçiş</span>
            <div className="kpi-icon icon-cyan">
              <i className="fa-solid fa-ticket" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.todayUcretsiz)}</h3>
            <div className="kpi-subtext">
              <span>Personel / abone geçişi</span>
            </div>
          </div>
        </div>
      </section>

      <div className="otopark-type-row">
        {TYPE_CARD_CONFIG.map((card) => {
          const value = typeCardValues[card.key];
          const pct = Math.round(
            (value / Math.max(kpis.todayGiris, value, 1)) * 100,
          );

          return (
            <div
              key={card.key}
              className="otopark-type-card"
              style={{ '--ot-color': card.color }}
            >
              <div className="otopark-type-head">
                <span
                  className="otopark-type-ico"
                  style={{ background: `${card.color}22`, color: card.color }}
                >
                  <i className={`fa-solid ${card.icon}`} />
                </span>
                <div>
                  <h3 className="otopark-type-title">{card.label}</h3>
                  <p className="otopark-type-sub">{card.sub}</p>
                </div>
              </div>
              <p className="otopark-type-value">{fmt(value)}</p>
              <div className="otopark-progress-wrap">
                <div className="otopark-progress-track">
                  <div
                    className="otopark-progress-bar"
                    style={{
                      width: `${Math.min(pct, 100)}%`,
                      background: card.color,
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="otopark-charts-row">
        <section className="section-card" aria-label="Aylık giriş çıkış">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-line icon-title" /> Aylık Giriş
                &amp; Çıkış
              </h2>
              <p>Son 12 aydaki araç hareketleri</p>
            </div>
          </div>
          <div className="chart-wrap chart-tall">
            <Line data={trafficChartData} options={trafficChartOptions} />
          </div>
        </section>

        <section className="section-card" aria-label="Gelir dağılımı">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-pie icon-title" /> Geçiş Tipi
                Dağılımı
              </h2>
              <p>Ücretli / ücretsiz geçiş oranları</p>
            </div>
          </div>
          <div className="chart-wrap chart-tall">
            <Doughnut data={passChartData} options={passChartOptions} />
          </div>
        </section>
      </div>

      <section className="section-card" aria-label="Otopark günlük özet">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-table-list icon-title" /> Otopark Alanı
              Özeti
            </h2>
            <p>Kampüs otoparklarına göre bugünkü hareketler</p>
          </div>
          <button type="button" className="export-btn" onClick={handleExport}>
            <i className="fa-solid fa-file-excel" /> Excel
          </button>
        </div>
        <div className="otopark-table-wrap">
          <table className="otopark-table">
            <thead>
              <tr>
                <th>Otopark Adı</th>
                <th className="num">Kapasite</th>
                <th className="num">Giriş</th>
                <th className="num">Çıkış</th>
                <th className="num">Ücretsiz</th>
                <th className="num">Gelir</th>
                <th>Doluluk</th>
              </tr>
            </thead>
            <tbody>
              {parkingLots.map((lot) => {
                const pct = getOccupancyPct(lot);
                const barClass = getOccupancyBarClass(pct);

                return (
                  <tr key={lot.ad}>
                    <td>
                      <strong>{lot.ad}</strong>
                    </td>
                    <td className="num">{fmt(lot.kapasite)}</td>
                    <td className="num">{fmt(lot.giris)}</td>
                    <td className="num">{fmt(lot.cikis)}</td>
                    <td className="num">{fmt(lot.ucretsiz)}</td>
                    <td className="num">{fmtCurrency(lot.gelir)}</td>
                    <td>
                      <div className="oran-wrap">
                        <div className="oran-track">
                          <div
                            className={`oran-bar ${barClass}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="oran-label">%{pct}</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Parking;
