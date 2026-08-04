import { useMemo } from 'react';
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { genderByFacultyChart } from '../../data/studentOverviewData';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);
ChartJS.defaults.color = '#6b7280';
ChartJS.defaults.font.family = 'Helvetica, Arial, sans-serif';

function StudentFacultyGenderChart() {
  const { title, subtitle, labels, female, male, femaleColor, maleColor } =
    genderByFacultyChart;

  const data = useMemo(
    () => ({
      labels,
      datasets: [
        {
          label: 'Kadın',
          data: female,
          backgroundColor: femaleColor,
          borderRadius: 6,
          maxBarThickness: 28,
        },
        {
          label: 'Erkek',
          data: male,
          backgroundColor: maleColor,
          borderRadius: 6,
          maxBarThickness: 28,
        },
      ],
    }),
    [labels, female, male, femaleColor, maleColor]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { boxWidth: 12, padding: 14 },
        },
      },
      scales: {
        x: { grid: { display: false } },
        y: {
          beginAtZero: true,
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
        <Bar data={data} options={options} />
      </div>
    </article>
  );
}

export default StudentFacultyGenderChart;
