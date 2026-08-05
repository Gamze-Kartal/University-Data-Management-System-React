import { useMemo, useState } from 'react';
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
  donations,
  filterDonations,
  fmt,
  fmtCurrency,
  getDonationKpis,
  getTypeMap,
  getUniqueYears,
  typeConfig,
  YEARLY_BAR_COLORS,
  yearlyIncome,
} from '../../data/donationsData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import './Donations.css';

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

const EMPTY_FILTERS = {
  name: '',
  tur: '',
  yil: '',
  minAmount: '',
};

/**
 * Bağış Verileri — kaynak: bagis.html + bagis.js
 */
function Donations() {
  const kpis = useMemo(() => getDonationKpis(), []);
  const typeMap = useMemo(() => getTypeMap(), []);
  const years = useMemo(() => getUniqueYears(), []);

  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [appliedFilters, setAppliedFilters] = useState(EMPTY_FILTERS);

  const filteredDonations = useMemo(() => {
    const minRaw = appliedFilters.minAmount;
    const minAmount = minRaw === '' ? null : Number(minRaw);

    return filterDonations({
      name: appliedFilters.name,
      tur: appliedFilters.tur,
      yil: appliedFilters.yil,
      minAmount,
    });
  }, [appliedFilters]);

  const typeLabels = useMemo(() => Object.keys(typeMap), [typeMap]);

  const yearChartData = useMemo(
    () => ({
      labels: yearlyIncome.map((y) => String(y.year)),
      datasets: [
        {
          label: 'Bağış Miktarı',
          data: yearlyIncome.map((y) => y.amount),
          backgroundColor: yearlyIncome.map(
            (_, i) => YEARLY_BAR_COLORS[i % YEARLY_BAR_COLORS.length],
          ),
          borderRadius: 8,
          borderSkipped: false,
        },
      ],
    }),
    [],
  );

  const yearChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label(ctx) {
              return ` ${fmtCurrency(ctx.parsed.y)}`;
            },
          },
        },
      },
      scales: {
        x: {
          ticks: { color: TEXT_COLOR, font: { size: 12 } },
          grid: { display: false },
        },
        y: {
          beginAtZero: true,
          ticks: {
            color: TEXT_COLOR,
            callback: (v) => `${v / 1000000}M ₺`,
          },
          grid: { color: GRID_COLOR },
        },
      },
    }),
    [],
  );

  const typeChartData = useMemo(
    () => ({
      labels: typeLabels,
      datasets: [
        {
          data: typeLabels.map((t) => typeMap[t].sayi),
          backgroundColor: typeLabels.map(
            (t) => (typeConfig[t] || {}).color || '#6366f1',
          ),
          borderWidth: 0,
        },
      ],
    }),
    [typeLabels, typeMap],
  );

  const typeChartOptions = useMemo(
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
              const pct = ((ctx.parsed / kpis.totalCount) * 100).toFixed(1);
              return ` ${ctx.label}: ${ctx.parsed.toLocaleString('tr-TR')} (%${pct})`;
            },
          },
        },
      },
    }),
    [kpis.totalCount],
  );

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleApplyFilters = () => {
    setAppliedFilters(filters);
  };

  const handleClearFilters = () => {
    setFilters(EMPTY_FILTERS);
    setAppliedFilters(EMPTY_FILTERS);
  };

  const handleExport = () => {
    const source = filteredDonations.length ? filteredDonations : donations;
    const rows = [
      ['Bağış Adı', 'Tür', 'Yıl', 'Bağış Sayısı', 'Toplam Miktar (₺)'],
      ...source.map((b) => [b.ad, b.tur, b.yil, b.sayi, b.miktar]),
    ];
    const bom = '\uFEFF';
    const csv = rows
      .map((row) => row.map((cell) => `"${cell}"`).join(','))
      .join('\n');
    const blob = new Blob([bom + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'bagis-verileri.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="donation-module">
      <section className="kpi-grid" aria-label="Bağış özetleri">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Bağış Sayısı</span>
            <div className="kpi-icon icon-indigo">
              <i className="fa-solid fa-hand-holding-heart" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.totalCount)}</h3>
            <div className="kpi-subtext">
              <span>Kayıtlı bağış işlemi</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Bağış Miktarı</span>
            <div className="kpi-icon icon-emerald">
              <i className="fa-solid fa-coins" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmtCurrency(kpis.totalAmount)}</h3>
            <div className="kpi-subtext">
              <span>Tüm yıllar toplamı</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Bu Yıl Bağış</span>
            <div className="kpi-icon icon-amber">
              <i className="fa-solid fa-calendar-check" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmtCurrency(kpis.year2026)}</h3>
            <div className="kpi-subtext">
              <span>2026 yılı</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Ortalama Bağış</span>
            <div className="kpi-icon icon-cyan">
              <i className="fa-solid fa-chart-simple" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmtCurrency(kpis.avgAmount)}</h3>
            <div className="kpi-subtext">
              <span>Bağış başına ortalama</span>
            </div>
          </div>
        </div>
      </section>

      <div className="bagis-type-row">
        {typeLabels.map((tur) => {
          const cfg = typeConfig[tur] || {
            color: '#6366f1',
            icon: 'fa-gift',
            sub: tur,
          };
          const stats = typeMap[tur];
          const pct = Math.round((stats.miktar / kpis.totalAmount) * 100);

          return (
            <div
              key={tur}
              className="bagis-type-card"
              style={{ '--bagis-color': cfg.color }}
            >
              <div className="bagis-type-head">
                <span
                  className="bagis-type-ico"
                  style={{ background: `${cfg.color}22`, color: cfg.color }}
                >
                  <i className={`fa-solid ${cfg.icon}`} />
                </span>
                <div>
                  <h3 className="bagis-type-title">{tur} Bağış</h3>
                  <p className="bagis-type-sub">{cfg.sub}</p>
                </div>
              </div>
              <p className="bagis-type-value">{fmtCurrency(stats.miktar)}</p>
              <div className="bagis-type-meta">
                <span>{fmt(stats.sayi)} bağış</span>
                <span>%{pct}</span>
              </div>
              <div className="bagis-progress-track">
                <div
                  className="bagis-progress-bar"
                  style={{ width: `${pct}%`, background: cfg.color }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="bagis-charts-row">
        <section className="section-card" aria-label="Yıllık bağış grafiği">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-column icon-title" /> Yıllık
                Bağış Miktarı
              </h2>
              <p>Yıllara göre toplanan toplam bağış tutarı</p>
            </div>
          </div>
          <div className="chart-wrap chart-tall">
            <Bar data={yearChartData} options={yearChartOptions} />
          </div>
        </section>

        <section className="section-card" aria-label="Bağış türü dağılımı">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-pie icon-title" /> Bağış Türü
                Dağılımı
              </h2>
              <p>Bağış sayılarına göre tür oranları</p>
            </div>
          </div>
          <div className="chart-wrap chart-tall">
            <Doughnut data={typeChartData} options={typeChartOptions} />
          </div>
        </section>
      </div>

      <section className="section-card" aria-label="Bağış listesi">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-table-list icon-title" /> Bağış Listesi
            </h2>
            <p>Son bağış kayıtları ve tutarları</p>
          </div>
          <button type="button" className="export-btn" onClick={handleExport}>
            <i className="fa-solid fa-file-excel" /> Excel
          </button>
        </div>

        <div className="bagis-filter-panel">
          <div className="filter-field">
            <label htmlFor="filterBagisName">Bağış Adı / Kaynak</label>
            <input
              className="form-control"
              type="search"
              id="filterBagisName"
              placeholder="Bağış adı ara"
              autoComplete="off"
              value={filters.name}
              onChange={(e) => handleFilterChange('name', e.target.value)}
            />
          </div>
          <div className="filter-field">
            <label htmlFor="filterBagisTur">Tür</label>
            <select
              className="form-control"
              id="filterBagisTur"
              value={filters.tur}
              onChange={(e) => handleFilterChange('tur', e.target.value)}
            >
              <option value="">Tüm türler</option>
              <option value="Nakdi">Nakdi</option>
              <option value="Ayni">Ayni</option>
              <option value="Proje">Proje</option>
            </select>
          </div>
          <div className="filter-field">
            <label htmlFor="filterBagisYil">Yıl</label>
            <select
              className="form-control"
              id="filterBagisYil"
              value={filters.yil}
              onChange={(e) => handleFilterChange('yil', e.target.value)}
            >
              <option value="">Tüm yıllar</option>
              {years.map((year) => (
                <option key={year} value={String(year)}>
                  {year}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-field">
            <label htmlFor="filterBagisMin">Min. Miktar (₺)</label>
            <input
              className="form-control"
              type="number"
              id="filterBagisMin"
              placeholder="Örn. 500000"
              min="0"
              step="1000"
              value={filters.minAmount}
              onChange={(e) => handleFilterChange('minAmount', e.target.value)}
            />
          </div>
          <div className="filter-actions">
            <button
              type="button"
              className="filter-apply-btn"
              onClick={handleApplyFilters}
            >
              Tamam
            </button>
            <button
              type="button"
              className="filter-clear-btn"
              onClick={handleClearFilters}
            >
              Temizle
            </button>
          </div>
        </div>

        <div className="bagis-table-wrap">
          <table className="bagis-table">
            <thead>
              <tr>
                <th>Bağış Adı / Kaynak</th>
                <th>Tür</th>
                <th className="num">Yıl</th>
                <th className="num">Bağış Sayısı</th>
                <th className="num">Toplam Miktar</th>
              </tr>
            </thead>
            <tbody>
              {filteredDonations.length === 0 ? (
                <tr className="empty-row">
                  <td colSpan={5}>Kayıt bulunamadı.</td>
                </tr>
              ) : (
                filteredDonations.map((b) => {
                  const cfg = typeConfig[b.tur] || { color: '#6366f1' };

                  return (
                    <tr key={`${b.ad}-${b.yil}`}>
                      <td>
                        <strong>{b.ad}</strong>
                      </td>
                      <td>
                        <span
                          className="tur-badge"
                          style={{
                            background: `${cfg.color}22`,
                            color: cfg.color,
                            borderColor: `${cfg.color}44`,
                          }}
                        >
                          {b.tur}
                        </span>
                      </td>
                      <td className="num">{b.yil}</td>
                      <td className="num">{fmt(b.sayi)}</td>
                      <td className="num">{fmtCurrency(b.miktar)}</td>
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

export default Donations;
