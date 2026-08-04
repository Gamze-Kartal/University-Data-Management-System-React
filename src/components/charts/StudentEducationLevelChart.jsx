import { useMemo } from 'react';
import {
  ArcElement,
  Chart as ChartJS,
  Legend,
  Tooltip,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { educationLevelChart } from '../../data/studentOverviewData';

ChartJS.register(ArcElement, Tooltip, Legend);
ChartJS.defaults.color = '#6b7280';
ChartJS.defaults.font.family = 'Helvetica, Arial, sans-serif';

function StudentEducationLevelChart() {
  const { title, subtitle, labels, values, colors } = educationLevelChart;

  const data = useMemo(
    () => ({
      labels,
      datasets: [
        {
          data: values,
          backgroundColor: colors,
          borderWidth: 0,
        },
      ],
    }),
    [labels, values, colors]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '62%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { boxWidth: 12, padding: 14 },
        },
      },
    }),
    []
  );

  return (
    <article className="card">
      <header className="card-head">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
      </header>
      <div className="chart-box chart-box--sm">
        <Doughnut data={data} options={options} />
      </div>
    </article>
  );
}

export default StudentEducationLevelChart;
