import { useEffect, useMemo, useState } from 'react';
import { financeApi } from '../../config/gelirverileri';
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
  AYLAR_KISA,
  CATEGORY_COLORS,
  DEFAULT_INCOME_YEAR,
  fmt,
  INCOME_CATEGORIES,
  INCOME_YEARS,
} from '../../data/incomeData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import './Finance.css';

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

/**
 * Gelir Verileri — API Entegrasyonlu Versiyon
 */
function IncomeData() {
  const [selectedYear, setSelectedYear] = useState(DEFAULT_INCOME_YEAR);
  const [loading, setLoading] = useState(true);

  const [apiSummary, setApiSummary] = useState(null);
  const [apiMonthly, setApiMonthly] = useState([]);
  const [apiItems, setApiItems] = useState([]);
  const [apiDistribution, setApiDistribution] = useState({});
  const [apiCategorySummary, setApiCategorySummary] = useState([]);

useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Tüm 5 API'yi de çağırıyoruz
        const [summary, monthly, items, distribution, catSummary] = await Promise.all([
          financeApi.getIncomeSummary(selectedYear),
          financeApi.getMonthlyIncome(selectedYear),
          financeApi.getIncomeItems(selectedYear),
          financeApi.getIncomeDistribution(selectedYear),
          financeApi.getCategorySummary(selectedYear) // Yeni Eklendi
        ]);

        setApiSummary(summary);
        setApiMonthly(monthly);
        setApiItems(items);
        setApiDistribution(distribution);
        setApiCategorySummary(catSummary); // Yeni Eklendi
        
      } catch (error) {
        console.error("Veriler çekilirken hata oluştu:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [selectedYear]);

  // DİKKAT: Burada artık SADECE BİR TANE yearData bloğu var!
  const yearData = useMemo(() => {
    if (loading) return { categories: {}, monthly: [], items: [] };
    
    // Aylık gelir trendi (Bar Grafik) için eşleştirme
    const aylar = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
    const chartMonthlyData = aylar.map(ayIsmi => {
      const foundMonth = (apiMonthly || []).find(m => m.month === ayIsmi);
      return foundMonth ? foundMonth.monthlyTotalIncome : 0;
    });

    // Kategorik dağılım (Pasta Grafik) için Backend'den gelen diziyi objeye çeviriyoruz
    const categoryMap = {};
    if (Array.isArray(apiDistribution)) {
      apiDistribution.forEach(item => {
         categoryMap[item.incomeCategory] = item.incomeAmount;
      });
    }

    return { 
      categories: categoryMap, 
      monthly: chartMonthlyData, 
      items: apiItems || [] 
    };
  }, [apiDistribution, apiMonthly, apiItems, loading]);

  const kpis = useMemo(() => {
    if (loading || !apiSummary) return { toplam: 0, tesebbus: 0, bagis: 0, diger: 0, yearSub: 'Yükleniyor...' };
    
    return {
      toplam: apiSummary.totalIncome || 0,
      tesebbus: apiSummary.enterpriseAndPropertyIncome || 0,
      bagis: apiSummary.donationAndAidIncome || 0,
      diger: apiSummary.otherIncome || 0,
      yearSub: `${apiSummary.selectedYear} Yılı Özeti` || 'Güncel Veri'
    };
  }, [apiSummary, loading]);

const typeCards = useMemo(() => {
    // Veriler henüz gelmediyse veya boşsa boş dizi dön
    if (loading || !apiCategorySummary) return [];

    // Backend'den gelen objeyi bizim arayüzün beklediği dizi yapısına çeviriyoruz
    return [
      {
        ad: "Teşebbüs ve Mülkiyet Geliri",
        color: CATEGORY_COLORS["Teşebbüs ve Mülkiyet Geliri"] || '#6366f1',
        pct: apiCategorySummary.enterpriseAndPropertyShare || 0,
        tutar: apiCategorySummary.enterpriseAndPropertyAmount || 0
      },
      {
        ad: "Bağış ve Yardımlar",
        color: CATEGORY_COLORS["Bağış ve Yardımlar"] || '#f59e0b',
        pct: apiCategorySummary.donationAndAidShare || 0,
        tutar: apiCategorySummary.donationAndAidAmount || 0
      },
      {
        ad: "Diğer Gelirler",
        color: CATEGORY_COLORS["Diğer Gelirler"] || '#06b6d4',
        pct: apiCategorySummary.otherIncomeShare || 0,
        tutar: apiCategorySummary.otherIncomeAmount || 0
      }
    ];
  }, [apiCategorySummary, loading]);

  const tableRows = useMemo(() => {
    if (loading) return [];
    
    return apiItems.map(item => ({
      ad: item.itemName, 
      kategori: item.category, 
      tutar: item.amount, 
      pct: item.share || 0, 
      color: CATEGORY_COLORS[item.category] || '#6b7280'
    }));
  }, [apiItems, loading]);

  const pieChartData = useMemo(
    () => ({
      labels: INCOME_CATEGORIES,
      datasets: [
        {
          data: INCOME_CATEGORIES.map((key) => yearData.categories[key] || 0),
          backgroundColor: INCOME_CATEGORIES.map((key) => CATEGORY_COLORS[key]),
          borderWidth: 0,
          hoverOffset: 6,
        },
      ],
    }),
    [yearData],
  );

  const pieChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '60%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { boxWidth: 12, padding: 12, color: TEXT_COLOR },
        },
        tooltip: {
          callbacks: {
            label(context) {
              return ` ${context.label}: ${fmt(context.raw)}`;
            },
          },
        },
      },
    }),
    [],
  );

  const barChartData = useMemo(
    () => ({
      labels: AYLAR_KISA,
      datasets: [
        {
          label: 'Gelir',
          data: yearData.monthly,
          backgroundColor: 'rgba(16,185,129,0.75)',
          borderRadius: 6,
          borderSkipped: false,
        },
      ],
    }),
    [yearData],
  );

  const barChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: {
          ticks: { color: TEXT_COLOR },
          grid: { display: false },
        },
        y: {
          beginAtZero: true,
          ticks: {
            color: TEXT_COLOR,
            callback(value) {
              return `${value / 1000000}M`;
            },
          },
          grid: { color: GRID_COLOR },
        },
      },
    }),
    [],
  );

  const handleYearChange = (event) => {
    setSelectedYear(Number(event.target.value));
  };

const handleExport = () => {
    financeApi.exportToExcel(selectedYear);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px' }}>
        <p style={{ color: '#6b7280', fontSize: '1.2rem' }}>Veriler Yükleniyor...</p>
      </div>
    );
  }

  return (
    <div className="finance-module income-module">
      <div className="page-header-section page-header-section--actions">
        <select
          className="form-control year-select"
          aria-label="Yıl seç"
          value={selectedYear}
          onChange={handleYearChange}
        >
          {INCOME_YEARS.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      <section className="kpi-grid" aria-label="Gelir özetleri">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Gelir</span>
            <div className="kpi-icon icon-emerald">
              <i className="fa-solid fa-sack-dollar" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.toplam)}</h3>
            <div className="kpi-subtext">
              <span>{kpis.yearSub}</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Teşebbüs &amp; Mülkiyet</span>
            <div className="kpi-icon icon-indigo">
              <i className="fa-solid fa-building" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.tesebbus)}</h3>
            <div className="kpi-subtext">
              <span>Kira, işletme ve mülkiyet</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Bağış &amp; Yardımlar</span>
            <div className="kpi-icon icon-amber">
              <i className="fa-solid fa-hand-holding-heart" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.bagis)}</h3>
            <div className="kpi-subtext">
              <span>Bağış ve yardım gelirleri</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Diğer Gelirler</span>
            <div className="kpi-icon icon-cyan">
              <i className="fa-solid fa-ellipsis" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.diger)}</h3>
            <div className="kpi-subtext">
              <span>Çeşitli gelir kalemleri</span>
            </div>
          </div>
        </div>
      </section>

      <div className="finans-type-row">
        {typeCards.map((card) => (
          <div
            key={card.ad}
            className="finans-type-card"
            style={{ '--fn-color': card.color }}
          >
            <div className="finans-type-head">
              <span
                className="finans-type-ico"
                style={{ background: `${card.color}22`, color: card.color }}
              >
                <i className="fa-solid fa-coins" />
              </span>
              <div>
                <h3 className="finans-type-title">{card.ad}</h3>
                <p className="finans-type-sub">%{card.pct} pay</p>
              </div>
            </div>
            <p className="finans-type-value">{fmt(card.tutar)}</p>
            <div className="finans-progress-track">
              <div
                className="finans-progress-bar"
                style={{ width: `${card.pct}%`, background: card.color }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="finans-charts-row">
        <section className="section-card" aria-label="Gelir dağılımı">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-pie icon-title" /> Gelir Dağılımı
              </h2>
              <p>Ana gelir kalemlerine göre oranlar</p>
            </div>
          </div>
          <div className="chart-wrap">
            <Doughnut data={pieChartData} options={pieChartOptions} />
          </div>
        </section>

        <section className="section-card" aria-label="Aylık gelir">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-column icon-title" /> Aylık Gelir
              </h2>
              <p>Seçili yılda aylık toplam gelir</p>
            </div>
          </div>
          <div className="chart-wrap">
            <Bar data={barChartData} options={barChartOptions} />
          </div>
        </section>
      </div>

      <section className="section-card" aria-label="Gelir kalemleri tablosu">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-table-list icon-title" /> Gelir Kalemleri
            </h2>
            <p>Detaylı gelir kayıtları</p>
          </div>
          <button type="button" className="export-btn" onClick={handleExport}>
            <i className="fa-solid fa-file-excel" /> Excel
          </button>
        </div>
        <div className="finans-table-wrap">
          <table className="finans-table">
            <thead>
              <tr>
                <th>Kalem</th>
                <th>Kategori</th>
                <th className="num">Tutar</th>
                <th className="num">Pay</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row) => (
                <tr key={row.ad}>
                  <td>
                    <strong>{row.ad}</strong>
                  </td>
                  <td>
                    <span
                      className="finans-badge"
                      style={{ background: `${row.color}22`, color: row.color }}
                    >
                      {row.kategori}
                    </span>
                  </td>
                  <td className="num">{fmt(row.tutar)}</td>
                  <td className="num">%{row.pct}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default IncomeData;
