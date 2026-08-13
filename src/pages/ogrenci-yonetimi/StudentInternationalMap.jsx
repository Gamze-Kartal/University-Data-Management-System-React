import { useEffect, useMemo, useState } from 'react';
import { ArcElement, Chart as ChartJS, Legend, Tooltip } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import StudentKpiArticle from '../../components/cards/StudentKpiArticle';
import WorldStudentMap from '../../components/maps/WorldStudentMap';
import UlusCountryTable from '../../components/tables/UlusCountryTable';
import { internationalApi } from '../../config/internationalApi';
import { worldMapCard } from '../../data/internationalStudentData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import '../../styles/student-dashboard-sections.css';
import './StudentModule.css';

ChartJS.register(ArcElement, Tooltip, Legend);
ChartJS.defaults.color = '#6b7280';
ChartJS.defaults.font.family = 'Helvetica, Arial, sans-serif';

function StudentInternationalMap() {
  const [loading, setLoading] = useState(true);
  const [apiSummary, setApiSummary] = useState(null);
  const [apiDepartment, setApiDepartment] = useState([]);
  const [apiMapData, setApiMapData] = useState(null);
  const [apiCountries, setApiCountries] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [summary, dept, mapData, countries] = await Promise.all([
          internationalApi.getSummary(),
          internationalApi.getDepartmentBased(),
          internationalApi.getMapData(),
          internationalApi.getCountries()
        ]);
        setApiSummary(summary);
        setApiDepartment(dept);
        setApiMapData(mapData);
        setApiCountries(countries);
      } catch (error) {
        console.error("Uluslararası öğrenci verileri çekilirken hata oluştu:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

const dynamicKpis = useMemo(() => {
    if (!apiSummary) return [];
    return [
      {
        id: 1,
        label: 'Toplam Uluslararası Öğrenci',
        value: apiSummary.internationalStudentCount || 0,
        icon: 'fa-globe',
        iconTone: 'primary',
        sub: 'Kayıtlı aktif öğrenci'
      },
      {
        id: 2,
        label: 'Değişim Öğrencisi',
        value: apiSummary.exchangeStudentCount || 0,
        icon: 'fa-exchange-alt',
        iconTone: 'success',
        sub: 'Erasmus & Mevlana'
      },
      {
        id: 3,
        label: 'Öğrenci Gelen Ülke',
        value: apiSummary.countryCount || 0,
        icon: 'fa-flag',
        iconTone: 'warning',
        sub: 'Farklı uyruk'
      },
      {
        id: 4,
        label: 'Genel Oran',
        value: `%${apiSummary.internationalStudentRatioToTotal || 0}`,
        icon: 'fa-chart-pie',
        iconTone: 'info',
        sub: 'Toplam öğrenciye oranı'
      }
    ];
  }, [apiSummary]);

  const chartData = useMemo(() => {
    const labels = apiDepartment.map(d => d.departmentName);
    const values = apiDepartment.map(d => d.studentRatio);
    const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#14b8a6', '#f59e0b']; 

    return {
      labels,
      datasets: [
        {
          label: 'Öğrenci Oranı',
          data: values,
          backgroundColor: colors.slice(0, labels.length),
          borderWidth: 0,
        },
      ],
    };
  }, [apiDepartment]);

  const chartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { boxWidth: 12, padding: 14 },
        },
        tooltip: {
          callbacks: {
            label(ctx) {
              return `${ctx.label}: %${ctx.parsed}`;
            },
          },
        },
      },
    }),
    [],
  );

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px' }}>
        <p style={{ color: '#6b7280', fontSize: '1.2rem' }}>Uluslararası Öğrenci Verileri Yükleniyor...</p>
      </div>
    );
  }

  return (
    <div className="student-module">
      <section className="view-panel" data-panel="uluslararasi">
        <section className="kpi-row kpi-row--4">
          {dynamicKpis.map((item) => (
            <StudentKpiArticle
              key={item.id}
              label={item.label}
              value={item.value}
              icon={item.icon}
              iconTone={item.iconTone}
              sub={item.sub}
            />
          ))}
        </section>

        <section className="charts charts--stack">
          <article className="card card--wide world-map-card">
            <header className="card-head">
              <div>
                <h2>{worldMapCard.title}</h2>
                <p>{worldMapCard.subtitle}</p>
              </div>
            </header>
            <WorldStudentMap mapData={apiMapData} />
          </article>

          <article className="card card--wide ulus-analytics-card">
            <div className="ulus-analytics-grid">
              <div className="ulus-analytics-chart">
                <header className="card-head">
                  <div>
                    <h2>Bölüm Bazlı Dağılım</h2>
                    <p>Uluslararası öğrencilerin en çok tercih ettiği bölümler</p>
                  </div>
                </header>
                <div className="chart-box chart-box--donut chart-box--ulus">
                  <Doughnut data={chartData} options={chartOptions} />
                </div>
              </div>
              <div className="ulus-analytics-table">
                <UlusCountryTable tableData={apiCountries} />
              </div>
            </div>
          </article>
        </section>
      </section>
    </div>
  );
}

export default StudentInternationalMap;
