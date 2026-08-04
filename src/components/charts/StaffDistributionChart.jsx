import { useMemo } from 'react';
import { ArcElement, Chart as ChartJS, Legend, Tooltip } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import ChartCard from './ChartCard';
import { staffDistributionChartData } from '../../data/dashboardData';

ChartJS.register(ArcElement, Tooltip, Legend);

const TEXT_COLOR = '#525f7f';

function StaffDistributionChart() {
  const { title, subtitle, labels, values, colors } = staffDistributionChartData;

  const data = useMemo(
    () => ({
      labels,
      datasets: [
        {
          data: values,
          backgroundColor: colors,
          borderWidth: 3,
          borderColor: '#ffffff',
        },
      ],
    }),
    [labels, values, colors]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '70%',
      plugins: {
        legend: {
          position: 'right',
          labels: {
            color: TEXT_COLOR,
            padding: 14,
            usePointStyle: true,
            pointStyle: 'circle',
            font: {
              family: 'Helvetica, Arial, sans-serif',
              weight: '600',
              size: 12,
            },
          },
        },
        tooltip: {
          backgroundColor: '#172b4d',
          padding: 12,
          cornerRadius: 6,
          callbacks: {
            label(context) {
              return ` ${context.label}: ${context.parsed.toLocaleString('tr-TR')} Kişi`;
            },
          },
        },
      },
    }),
    []
  );

  return (
    <ChartCard
      title={title}
      subtitle={subtitle}
      icon="fa-solid fa-chart-pie"
    >
      <div className="chart-card__canvas--donut">
        <Doughnut data={data} options={options} />
      </div>
    </ChartCard>
  );
}

export default StaffDistributionChart;
