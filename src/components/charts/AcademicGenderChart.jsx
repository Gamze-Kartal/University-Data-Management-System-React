import { useMemo } from 'react';
import { ArcElement, Chart as ChartJS, Legend, Tooltip } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { genderDistributionChart as cfg } from '../../data/academicStaffData';

ChartJS.register(ArcElement, Tooltip, Legend);

function AcademicGenderChart({ data: apiData }) {
  const chartData = useMemo(
    () => ({
      labels: apiData?.labels || [],
      datasets: [
        {
          data: apiData?.values || [],
          backgroundColor: cfg.colors, // Renkler eski ayar dosyasından gelmeye devam edebilir
          borderWidth: 3,
          borderColor: '#ffffff',
        },
      ],
    }),
    [apiData],
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: cfg.cutout,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: '#475569', padding: 12 },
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
      <div className="chart-container donut-container">
        <Doughnut data={chartData} options={options} />
      </div>
    </div>
  );
}

export default AcademicGenderChart;
