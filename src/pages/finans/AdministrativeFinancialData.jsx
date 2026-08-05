import { useEffect, useMemo, useState } from 'react';
import {
  ArcElement,
  Chart as ChartJS,
  Legend,
  Tooltip,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import {
  ADMIN_FINANCE_YEARS,
  ALACAK_CHART_COLORS,
  allRecords,
  BORC_CHART_COLORS,
  filterRecords,
  fmt,
  formatDate,
  getAlacakChartData,
  getBorcChartData,
  getKpis,
} from '../../data/administrativeFinancialData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import './Finance.css';

ChartJS.register(ArcElement, Tooltip, Legend);

ChartJS.defaults.color = '#6b7280';
ChartJS.defaults.font.family = 'Helvetica, Arial, sans-serif';

function useIsDarkTheme() {
  const [isDark, setIsDark] = useState(
    () => document.documentElement.getAttribute('data-theme') === 'dark',
  );

  useEffect(() => {
    const el = document.documentElement;
    const observer = new MutationObserver(() => {
      setIsDark(el.getAttribute('data-theme') === 'dark');
    });
    observer.observe(el, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  return isDark;
}

/**
 * İdari ve Mali Veriler — kaynak: idari-mali.html + idari-mali.js
 */
function AdministrativeFinancialData() {
  const isDark = useIsDarkTheme();
  const textColor = isDark ? '#94a3b8' : '#6b7280';

  const [selectedYear, setSelectedYear] = useState(2026);
  const [filterDraft, setFilterDraft] = useState('');
  const [filterTip, setFilterTip] = useState('');

  const kpis = useMemo(() => getKpis(selectedYear), [selectedYear]);
  const borcChart = useMemo(() => getBorcChartData(selectedYear), [selectedYear]);
  const alacakChart = useMemo(() => getAlacakChartData(selectedYear), [selectedYear]);

  const filteredRecords = useMemo(
    () => filterRecords(allRecords(selectedYear), filterTip),
    [selectedYear, filterTip],
  );

  const borcChartData = useMemo(
    () => ({
      labels: borcChart.labels,
      datasets: [
        {
          data: borcChart.values,
          backgroundColor: BORC_CHART_COLORS,
          borderWidth: 0,
          hoverOffset: 6,
        },
      ],
    }),
    [borcChart],
  );

  const alacakChartData = useMemo(
    () => ({
      labels: alacakChart.labels,
      datasets: [
        {
          data: alacakChart.values,
          backgroundColor: ALACAK_CHART_COLORS,
          borderWidth: 0,
          hoverOffset: 6,
        },
      ],
    }),
    [alacakChart],
  );

  const doughnutOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '58%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { boxWidth: 12, padding: 12, color: textColor },
        },
        tooltip: {
          callbacks: {
            label(ctx) {
              return ` ${ctx.label}: ${fmt(ctx.raw)}`;
            },
          },
        },
      },
    }),
    [textColor],
  );

  const handleYearChange = (event) => {
    setSelectedYear(Number(event.target.value));
    setFilterDraft('');
    setFilterTip('');
  };

  const handleApplyFilters = () => {
    setFilterTip(filterDraft);
  };

  const handleClearFilters = () => {
    setFilterDraft('');
    setFilterTip('');
  };

  const handleExport = () => {
    const rows = [
      ['Açıklama', 'Tip', 'Kategori', 'Tutar', 'Vade', 'Durum'],
      ...filteredRecords.map((r) => [
        r.ad,
        r.tip,
        r.kategori,
        r.tutar,
        formatDate(r.vade),
        r.durum,
      ]),
    ];
    const bom = '\uFEFF';
    const csv = rows.map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([bom + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `idari-mali-${selectedYear}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="finance-module administrative-finance-module">
      <div className="page-header-section page-header-section--actions">
        <select
          className="form-control year-select"
          id="yearSelect"
          aria-label="Yıl seç"
          value={String(selectedYear)}
          onChange={handleYearChange}
        >
          {ADMIN_FINANCE_YEARS.map((year) => (
            <option key={year} value={String(year)}>
              {year}
            </option>
          ))}
        </select>
      </div>

      <section className="kpi-grid" aria-label="İdari mali özetler">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Borç</span>
            <div className="kpi-icon icon-amber">
              <i className="fa-solid fa-file-invoice" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.toplamBorc)}</h3>
            <div className="kpi-subtext">
              <span>Açık borç tutarı</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Alacak</span>
            <div className="kpi-icon icon-emerald">
              <i className="fa-solid fa-hand-holding-dollar" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.toplamAlacak)}</h3>
            <div className="kpi-subtext">
              <span>Açık alacak tutarı</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Net Durum</span>
            <div className="kpi-icon icon-indigo">
              <i className="fa-solid fa-scale-balanced" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.net)}</h3>
            <div className="kpi-subtext">
              <span>Alacak − Borç</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Kayıt Sayısı</span>
            <div className="kpi-icon icon-cyan">
              <i className="fa-solid fa-list" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{String(kpis.kayitSayisi)}</h3>
            <div className="kpi-subtext">
              <span>Borç + alacak kaydı</span>
            </div>
          </div>
        </div>
      </section>

      <div className="finans-charts-row">
        <section className="section-card" id="borc" aria-label="Borç verileri">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-file-invoice icon-title" /> Borç Verileri
              </h2>
              <p>Türlere göre borç dağılımı</p>
            </div>
          </div>
          <div className="chart-wrap">
            <Doughnut data={borcChartData} options={doughnutOptions} />
          </div>
        </section>

        <section className="section-card" id="alacak" aria-label="Alacak verileri">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-hand-holding-dollar icon-title" /> Alacak Verileri
              </h2>
              <p>Türlere göre alacak dağılımı</p>
            </div>
          </div>
          <div className="chart-wrap">
            <Doughnut data={alacakChartData} options={doughnutOptions} />
          </div>
        </section>
      </div>

      <section className="section-card" aria-label="Borç ve alacak listesi">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-table-list icon-title" /> Borç ve Alacak Listesi
            </h2>
            <p>Seçili yıla ait mali kayıtlar</p>
          </div>
          <button type="button" className="export-btn" onClick={handleExport}>
            <i className="fa-solid fa-file-excel" /> Excel
          </button>
        </div>

        <div className="finans-filter-panel">
          <div className="filter-field">
            <label htmlFor="filterTip">Tip</label>
            <select
              className="form-control"
              id="filterTip"
              value={filterDraft}
              onChange={(e) => setFilterDraft(e.target.value)}
            >
              <option value="">Tümü</option>
              <option value="Borç">Borç</option>
              <option value="Alacak">Alacak</option>
            </select>
          </div>
          <div className="filter-actions">
            <button type="button" className="filter-apply-btn" onClick={handleApplyFilters}>
              Tamam
            </button>
            <button type="button" className="filter-clear-btn" onClick={handleClearFilters}>
              Temizle
            </button>
          </div>
        </div>

        <div className="finans-table-wrap">
          <table className="finans-table">
            <thead>
              <tr>
                <th>Açıklama</th>
                <th>Tip</th>
                <th>Kategori</th>
                <th className="num">Tutar</th>
                <th>Vade</th>
                <th>Durum</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.length === 0 ? (
                <tr className="empty-row">
                  <td colSpan={6}>Kayıt bulunamadı.</td>
                </tr>
              ) : (
                filteredRecords.map((r) => {
                  const tipColor = r.tip === 'Borç' ? '#f59e0b' : '#10b981';
                  const isOpen = r.durum === 'Açık';

                  return (
                    <tr key={`${r.ad}-${r.tip}-${r.vade}`}>
                      <td>
                        <strong>{r.ad}</strong>
                      </td>
                      <td>
                        <span
                          className="finans-badge"
                          style={{
                            background: `${tipColor}22`,
                            color: tipColor,
                          }}
                        >
                          {r.tip}
                        </span>
                      </td>
                      <td>{r.kategori}</td>
                      <td className="num">{fmt(r.tutar)}</td>
                      <td>{formatDate(r.vade)}</td>
                      <td>
                        <span className={`finans-status ${isOpen ? 'is-open' : 'is-done'}`}>
                          {r.durum}
                        </span>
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

export default AdministrativeFinancialData;
