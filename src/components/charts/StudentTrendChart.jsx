import { useMemo } from 'react';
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
import { studentTrendChart } from '../../data/studentOverviewData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);
ChartJS.defaults.color = '#6b7280';
ChartJS.defaults.font.family = 'Helvetica, Arial, sans-serif';

function StudentTrendChart() {
  const { title, subtitle, labels, values, borderColor, fillColor } =
    studentTrendChart;

  const data = useMemo(
    () => ({
      labels,
      datasets: [
        {
          label: 'Toplam öğrenci',
          data: values,
          borderColor,
          backgroundColor: fillColor,
          fill: true,
          tension: 0.35,
          pointRadius: 4,
          pointBackgroundColor: borderColor,
        },
      ],
    }),
    [labels, values, borderColor, fillColor]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false } },
        y: {
          beginAtZero: false,
          ticks: {
            callback(value) {
              return Number(value).toLocaleString('tr-TR');
            },
          },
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
        <Line data={data} options={options} />
      </div>
    </article>
  );
}

export default StudentTrendChart;
