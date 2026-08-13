import { useMemo } from 'react';
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
  Tooltip,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { facultyDistributionChart as cfg } from '../../data/academicStaffData';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

function AcademicFacultyChart({ data: apiData }) {
  const chartData = useMemo(
    () => ({
      // Eski statikcfg yerine API'den gelen apiData.labels ve apiData.values kullanıyoruz
      labels: apiData?.labels || [],
      datasets: [
        {
          label: 'Akademisyen Sayısı',
          data: apiData?.values || [],
          backgroundColor: cfg.barColor,
          borderRadius: 6,
        },
      ],
    }),
    [apiData],
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1e293b',
          padding: 12,
          cornerRadius: 8,
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#475569', font: { weight: '600' } },
        },
        y: {
          grid: { color: 'rgba(0, 0, 0, 0.06)' },
          ticks: { color: '#475569' },
        },
      },
    }),
    [],
  );

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <h3>
            <i className={`${cfg.icon} icon-title`} /> {cfg.title}
          </h3>
          <p>{cfg.subtitle}</p>
        </div>
      </div>
      <div className="chart-container bar-container" style={{ height: 280 }}>
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}

export default AcademicFacultyChart;
