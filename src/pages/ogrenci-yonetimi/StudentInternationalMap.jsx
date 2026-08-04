import { useMemo } from 'react';
import { ArcElement, Chart as ChartJS, Legend, Tooltip } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import StudentKpiArticle from '../../components/cards/StudentKpiArticle';
import WorldStudentMap from '../../components/maps/WorldStudentMap';
import UlusCountryTable from '../../components/tables/UlusCountryTable';
import {
  internationalDepartmentChart,
  internationalPrimaryKpis,
  worldMapCard,
} from '../../data/internationalStudentData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import '../../styles/student-dashboard-sections.css';
import './StudentModule.css';

ChartJS.register(ArcElement, Tooltip, Legend);
ChartJS.defaults.color = '#6b7280';
ChartJS.defaults.font.family = 'Helvetica, Arial, sans-serif';

function StudentInternationalMap() {
  const { title, subtitle, labels, values, colors, datasetLabel, cutout } =
    internationalDepartmentChart;

  const chartData = useMemo(
    () => ({
      labels,
      datasets: [
        {
          label: datasetLabel,
          data: values,
          backgroundColor: colors,
          borderWidth: 0,
        },
      ],
    }),
    [labels, values, colors, datasetLabel],
  );

  const chartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout,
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
    [cutout],
  );

  return (
    <div className="student-module">
      <section className="view-panel" data-panel="uluslararasi">
        <section className="kpi-row kpi-row--4">
          {internationalPrimaryKpis.map((item) => (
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
            <WorldStudentMap />
          </article>

          <article className="card card--wide ulus-analytics-card">
            <div className="ulus-analytics-grid">
              <div className="ulus-analytics-chart">
                <header className="card-head">
                  <div>
                    <h2>{title}</h2>
                    <p>{subtitle}</p>
                  </div>
                </header>
                <div className="chart-box chart-box--donut chart-box--ulus">
                  <Doughnut data={chartData} options={chartOptions} />
                </div>
              </div>
              <div className="ulus-analytics-table">
                <UlusCountryTable />
              </div>
            </div>
          </article>
        </section>
      </section>
    </div>
  );
}

export default StudentInternationalMap;
