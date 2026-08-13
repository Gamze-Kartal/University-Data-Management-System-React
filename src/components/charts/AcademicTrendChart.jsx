import { useMemo } from 'react';
import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { academicTrendChart as cfg } from '../../data/academicStaffData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
);

function AcademicTrendChart({ data: apiData }) {
  const chartData = useMemo(
    () => ({
      labels: apiData?.labels || [],
      datasets: [
        {
          label: 'Kadro Mevcudu',
          data: apiData?.values || [],
          borderColor: cfg.borderColor,
          backgroundColor: cfg.fillColor,
          fill: true,
          tension: 0.3,
          borderWidth: 3,
          pointRadius: 4,
          pointBackgroundColor: cfg.borderColor,
        },
      ],
    }),
    [apiData],
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#475569' },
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
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
}

export default AcademicTrendChart;
