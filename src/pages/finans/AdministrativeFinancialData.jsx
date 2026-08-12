import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArcElement,
  Chart as ChartJS,
  Legend,
  Tooltip,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import HeaderYearSelect from '../../components/headers/HeaderYearSelect';
import {
  getSelectedYear,
  getDebtReceivablesSummary,
  getDebtDistribution,
  getReceivableDistribution,
  getDebtReceivableItems,
  exportDebtReceivables,
} from '../../services/financeApi';
import {
  ADMIN_FINANCE_YEARS,
  ALACAK_CHART_COLORS,
  BORC_CHART_COLORS,
  fmt,
  formatDate,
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

  const [selectedYear, setSelectedYear] = useState(() => {
    const savedYear = localStorage.getItem('administrativeFinanceSelectedYear');
    return savedYear ? Number(savedYear) : '';
  });
  const [apiSelectedYear, setApiSelectedYear] = useState(null);
  const [summary, setSummary] = useState(null);
  const [debtDistribution, setDebtDistribution] = useState([]);
  const [receivableDistribution, setReceivableDistribution] = useState([]);
  const [items, setItems] = useState([]);
  const [filterDraft, setFilterDraft] = useState('');
  const [filterTip, setFilterTip] = useState('');
  useEffect(() => {
    if (selectedYear !== '') {
      setApiSelectedYear(selectedYear);
      return;
    }

    const fetchDefaultYear = async () => {
      try {
        const yearData = await getSelectedYear();

        setSelectedYear(yearData.selectedYear);
        setApiSelectedYear(yearData.selectedYear);
        localStorage.setItem(
          'administrativeFinanceSelectedYear',
          String(yearData.selectedYear),
        );

        console.log('Varsayılan yıl API cevabı:', yearData);
      } catch (error) {
        console.error('Yıl API hatası:', error);
      }
    };

    fetchDefaultYear();
  }, []);

  useEffect(() => {
    if (selectedYear === '') {
      return;
    }

    const fetchFinanceData = async () => {
      try {
        const summaryData = await getDebtReceivablesSummary(selectedYear);
        setSummary(summaryData);

        const debtData = await getDebtDistribution(selectedYear);
        setDebtDistribution(debtData);

        const receivableData = await getReceivableDistribution(selectedYear);
        setReceivableDistribution(receivableData);

        const itemsData = await getDebtReceivableItems(selectedYear);
        setItems(itemsData);

        console.log('Seçilen yıl:', selectedYear);
        console.log('Summary API cevabı:', summaryData);
        console.log('Borç dağılımı API cevabı:', debtData);
        console.log('Alacak dağılımı API cevabı:', receivableData);
        console.log('Borç ve alacak listesi API cevabı:', itemsData);
      } catch (error) {
        console.error('Finans API hatası:', error);
      }
    };

    fetchFinanceData();
  }, [selectedYear]);

  const filteredRecords = useMemo(() => {
    if (!filterTip) {
      return items;
    }

    return items.filter((item) => item.type === filterTip);
  }, [items, filterTip]);

  const borcChartData = useMemo(
    () => ({
      labels: debtDistribution.map((item) => item.debtCategory),
      datasets: [
        {
          data: debtDistribution.map((item) => item.amount),
          backgroundColor: BORC_CHART_COLORS,
          borderWidth: 0,
          hoverOffset: 6,
        },
      ],
    }),
    [debtDistribution],
  );

  const alacakChartData = useMemo(
    () => ({
      labels: receivableDistribution.map((item) => item.receivableCategory),
      datasets: [
        {
          data: receivableDistribution.map((item) => item.amount),
          backgroundColor: ALACAK_CHART_COLORS,
          borderWidth: 0,
          hoverOffset: 6,
        },
      ],
    }),
    [receivableDistribution],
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

  const handleYearChange = useCallback((event) => {
    const year = Number(event.target.value);

    setSelectedYear(year);
    setApiSelectedYear(year);
    localStorage.setItem('administrativeFinanceSelectedYear', String(year));

    setFilterDraft('');
    setFilterTip('');
  }, []);

  const handleApplyFilters = () => {
    setFilterTip(filterDraft);
  };

  const handleClearFilters = () => {
    setFilterDraft('');
    setFilterTip('');
  };

  const handleExport = async () => {
    try {
      const response = await exportDebtReceivables(selectedYear);

      const contentDisposition = response.headers['content-disposition'];
      const fileNameMatch = contentDisposition?.match(/filename="?([^"]+)"?/i);
      const fileName = fileNameMatch?.[1] || `borc-alacak-${selectedYear || apiSelectedYear || 'veri'}.xlsx`;

      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement('a');

      link.href = url;
      link.download = fileName;

      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Excel indirme hatası:', error);
    }
  };

  return (
    <div className="finance-module administrative-finance-module">
      <HeaderYearSelect
        value={selectedYear}
        options={ADMIN_FINANCE_YEARS}
        onChange={handleYearChange}
      />

      <section className="kpi-grid" aria-label="İdari mali özetler">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Borç</span>
            <div className="kpi-icon icon-amber">
              <i className="fa-solid fa-file-invoice" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{summary ? fmt(summary.totalDebt) : 'Yükleniyor...'}</h3>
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
            <h3 className="kpi-value">{summary ? fmt(summary.totalReceivable) : 'Yükleniyor...'}</h3>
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
            <h3 className="kpi-value">{summary ? fmt(summary.netStatus) : 'Yükleniyor...'}</h3>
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
            <h3 className="kpi-value">{summary ? String(summary.recordCount) : 'Yükleniyor...'}</h3>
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
                  const tipColor = r.type === 'Borç' ? '#f59e0b' : '#10b981';
                  const isOpen = r.status === 'Ödenmedi';

                  return (
                    <tr key={`${r.description}-${r.type}-${r.dueDate}`}>
                      <td>
                        <strong>{r.description}</strong>
                      </td>
                      <td>
                        <span
                          className="finans-badge"
                          style={{
                            background: `${tipColor}22`,
                            color: tipColor,
                          }}
                        >
                          {r.type}
                        </span>
                      </td>
                      <td>{r.category}</td>
                      <td className="num">{fmt(r.amount)}</td>
                      <td>{formatDate(r.dueDate)}</td>
                      <td>
                        <span className={`finans-status ${isOpen ? 'is-open' : 'is-done'}`}>
                          {r.status}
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