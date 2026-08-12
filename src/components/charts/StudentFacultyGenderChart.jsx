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

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);
ChartJS.defaults.color = '#6b7280';
ChartJS.defaults.font.family = 'Helvetica, Arial, sans-serif';

function StudentFacultyGenderChart({ facultyData = [] }) {
  const data = useMemo(
    () => ({
      labels: facultyData.map((item) => item.facultyName),
      datasets: [
        {
          label: 'Kadın',
          data: facultyData.map((item) => item.femaleStudentCount ?? 0),
          backgroundColor: '#7c72e8',
          borderRadius: 6,
          maxBarThickness: 28,
        },
        {
          label: 'Erkek',
          data: facultyData.map((item) => item.maleStudentCount ?? 0),
          backgroundColor: '#3b82f6',
          borderRadius: 6,
          maxBarThickness: 28,
        },
      ],
    }),
    [facultyData],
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
    [],
  );

  return (
    <article className="card">
      <header className="card-head">
        <div>
          <h2>Fakülteye Göre Cinsiyet</h2>
          <p>Kadın–erkek karşılaştırma</p>
        </div>
      </header>

      <div className="chart-box chart-box--sm">
        <Bar data={data} options={options} />
      </div>
    </article>
  );
}

export default StudentFacultyGenderChart;