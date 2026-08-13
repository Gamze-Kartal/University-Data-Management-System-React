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
import ChartCard from './ChartCard';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const TEXT_COLOR = '#525f7f';
const GRID_COLOR = 'rgba(136, 152, 170, 0.25)';

function FacultyStudentsChart({ dataItems = [] }) {
  const data = useMemo(
    () => ({
      labels: dataItems.map((item) => item.facultyName),
      datasets: [
        {
          label: 'Öğrenci Sayısı',
          data: dataItems.map((item) => item.studentCount),
          backgroundColor: ['#5e72e4', '#11cdef', '#2dce89', '#fb6340', '#f5365c'],
          borderRadius: 8,
          borderSkipped: false,
          barThickness: 28,
        },
      ],
    }),
    [dataItems],
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#172b4d',
          titleColor: '#ffffff',
          bodyColor: '#e9ecef',
          padding: 12,
          cornerRadius: 6,
          callbacks: {
            label(context) {
              return ` Toplam: ${context.parsed.y.toLocaleString('tr-TR')} Öğrenci`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: TEXT_COLOR,
            font: { family: 'Helvetica, Arial, sans-serif', weight: '600' },
          },
        },
        y: {
          beginAtZero: true,
          grid: { color: GRID_COLOR },
          ticks: {
            color: TEXT_COLOR,
            font: { family: 'Helvetica, Arial, sans-serif' },
          },
          border: { dash: [4, 4] },
        },
      },
    }),
    [],
  );

  return (
    <ChartCard
      title="Fakültelere Göre Öğrenci Dağılımı"
      subtitle="Fakülte bazında toplam öğrenci sayıları"
      icon="fa-solid fa-chart-column"
    >
      <div className="chart-card__canvas--bar">
        <Bar data={data} options={options} />
      </div>
    </ChartCard>
  );
}

export default FacultyStudentsChart;