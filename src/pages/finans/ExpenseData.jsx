import { useEffect, useMemo, useState } from 'react';
import {
  getExpenseSummary,
  getExpenseMonthly,
  getExpenseItems,
  exportExpense,
  getExpenseDistribution,
  getBudgetSummary,
} from '../../config/finansGiderler';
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
  EXPENSE_YEARS,
  fmt,
  getExpenseKpis,
  getSummaryCards,
  getYearData,
} from '../../data/expenseData';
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
 * Gider Verileri — kaynak: gider.html + gider.js
 */
function ExpenseData() {
  const [selectedYear, setSelectedYear] = useState(2025);
  const [monthlyData, setMonthlyData] = useState([]);

  useEffect(() => {
    getExpenseMonthly(selectedYear)
      .then((data) => {
        setMonthlyData(data);
      })
      .catch((error) => {
        console.error('Aylık gider verileri alınamadı:', error);
      });
  }, [selectedYear]);

  const [expenseItems, setExpenseItems] = useState([]);

  useEffect(() => {
    getExpenseItems()
      .then((data) => {
        setExpenseItems(data);
      })
      .catch((error) => {
        console.error('Gider kalemleri alınamadı:', error);
      });
  }, []);

  const [expenseDistribution, setExpenseDistribution] = useState({
    remainingAllocationRatio: 0,
    expenseRatio: 0,
    remainingAllocation: 0,
    totalExpense: 0,
  });

  useEffect(() => {
    getExpenseDistribution(selectedYear)
      .then((data) => {
        setExpenseDistribution(data);
      })
      .catch((error) => {
        console.error('Gider dağılım verileri alınamadı:', error);
      });
  }, [selectedYear]);

  const [expenseSummary, setExpenseSummary] = useState({
    totalAllocation: 0,
    selectedYear: 2025,
    expenseRatio: 0,
    remainingAllocation: 0,
    totalExpense: 0,
  });

  useEffect(() => {
  getExpenseSummary()
    .then((data) => {
      setExpenseSummary(data);
      setSelectedYear(data.selectedYear);
    })
    .catch((error) => {
      console.error('Gider özeti alınamadı:', error);
    });
}, []);

const [budgetSummary, setBudgetSummary] = useState({
  totalAllocationAmount: 0,
  remainingAllocationRatio: 0,
  totalExpenseRatio: 0,
  remainingAllocationAmount: 0,
  totalExpenseAmount: 0,
  totalAllocationRatio: 0,
});

useEffect(() => {
  getBudgetSummary(selectedYear)
    .then((data) => {
      setBudgetSummary(data);
    })
    .catch((error) => {
      console.error('Bütçe özeti alınamadı:', error);
    });
}, [selectedYear]);

  const yearData = useMemo(() => getYearData(selectedYear), [selectedYear]);

  const kpis = {
    odenek: expenseSummary.totalAllocation,
    harcama: expenseSummary.totalExpense,
    kalan: expenseSummary.remainingAllocation,
    oran: expenseSummary.expenseRatio,
  };
  const summaryCards = useMemo(() => getSummaryCards(yearData), [yearData]);

  const pieChartData = useMemo(
    () => ({
      labels: ['Harcama', 'Kalan Ödenek'],
      datasets: [
        {
          data: [
            expenseDistribution.expenseRatio,
            expenseDistribution.remainingAllocationRatio,
          ],
          backgroundColor: ['#f59e0b', '#10b981'],
          borderWidth: 0,
          hoverOffset: 6,
        },
      ],
    }),
    [
      expenseDistribution.expenseRatio,
      expenseDistribution.remainingAllocationRatio,
    ],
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
            label(ctx) {
              return ` ${ctx.label}: %${ctx.raw}`;
            },
          },
        },
      },
    }),
    [],
  );

  const barChartData = useMemo(
  () => ({
    labels: monthlyData.map((item) => item.month),
    datasets: [
      {
        label: 'Harcama',
        data: monthlyData.map((item) => item.monthlyExpense),
        backgroundColor: 'rgba(245,158,11,0.75)',
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  }),
  [monthlyData],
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
            callback: (v) => `${v / 1000000}M`,
          },
          grid: { color: GRID_COLOR },
        },
      },
    }),
    [],
  );

  function handleYearChange(e) {
    setSelectedYear(Number(e.target.value));
  }

  async function handleExport() {
  try {
    const blob = await exportExpense(selectedYear);

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `gider-verileri-${selectedYear}.xlsx`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Gider Excel dosyası alınamadı:', error);
  }
}

  return (
    <div className="finance-module expense-module">
      <div className="page-header-section page-header-section--actions">
        <select
          className="form-control year-select"
          aria-label="Yıl seç"
          value={selectedYear}
          onChange={handleYearChange}
        >
          {EXPENSE_YEARS.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      <section className="kpi-grid" aria-label="Gider özetleri">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Ödenek</span>
            <div className="kpi-icon icon-indigo">
              <i className="fa-solid fa-wallet" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.odenek)}</h3>
            <div className="kpi-subtext">
              <span>Yıllık tahsis edilen ödenek</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Harcama</span>
            <div className="kpi-icon icon-amber">
              <i className="fa-solid fa-arrow-trend-down" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.harcama)}</h3>
            <div className="kpi-subtext">
              <span>Gerçekleşen harcama</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Kalan Ödenek</span>
            <div className="kpi-icon icon-emerald">
              <i className="fa-solid fa-piggy-bank" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.kalan)}</h3>
            <div className="kpi-subtext">
              <span>{selectedYear} yılı bakiyesi</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Harcama Oranı</span>
            <div className="kpi-icon icon-cyan">
              <i className="fa-solid fa-percent" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">%{kpis.oran}</h3>
            <div className="kpi-subtext">
              <span>Ödenek kullanım oranı</span>
            </div>
          </div>
        </div>
      </section>

      <div className="finans-type-row">
        {summaryCards.map((card) => (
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
                <i className="fa-solid fa-wallet" />
              </span>
              <div>
                <h3 className="finans-type-title">{card.ad}</h3>
                <p className="finans-type-sub">%{card.pct}</p>
              </div>
            </div>
            <p className="finans-type-value">{fmt(card.val)}</p>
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
        <section className="section-card">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-pie icon-title" /> Ödenek Kullanımı
              </h2>
              <p>Harcama ve kalan ödenek oranı</p>
            </div>
          </div>
          <div className="chart-wrap">
            <Doughnut data={pieChartData} options={pieChartOptions} />
          </div>
        </section>

        <section className="section-card">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-column icon-title" /> Aylık Harcama
              </h2>
              <p>Seçili yılda aylık gerçekleşen harcama</p>
            </div>
          </div>
          <div className="chart-wrap">
            <Bar data={barChartData} options={barChartOptions} />
          </div>
        </section>
      </div>

      <section className="section-card">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-table-list icon-title" /> Gider Kalemleri
            </h2>
            <p>Ödenek, harcama ve kalan tutarlar</p>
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
                <th className="num">Ödenek</th>
                <th className="num">Harcama</th>
                <th className="num">Kalan</th>
                <th className="num">Oran</th>
              </tr>
            </thead>
            <tbody>
              {expenseItems.map((item) => (
                <tr key={item.itemName}>
                  <td>
                    <strong>{item.itemName}</strong>
                  </td>

                  <td className="num">
                    {fmt(item.allocation)}
                  </td>

                  <td className="num">
                    {fmt(item.expense)}
                  </td>

                  <td className="num">
                    {fmt(item.remaining)}
                  </td>

                  <td className="num">
                    %{item.ratio}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default ExpenseData;
