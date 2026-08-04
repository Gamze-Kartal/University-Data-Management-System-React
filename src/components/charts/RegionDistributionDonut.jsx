import { useMemo } from 'react';
import { ArcElement, Chart as ChartJS } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { BOLGE_DATA } from '../../data/turkeyMapData';
import './RegionDistributionDonut.css';

ChartJS.register(ArcElement);
ChartJS.defaults.color = '#6b7280';
ChartJS.defaults.font.family = 'Helvetica, Arial, sans-serif';

function RegionDistributionDonut({
  centerName = 'Marmara',
  centerPct = '28.1%',
  onHover,
  onClick,
  activeBolgeId = null,
}) {
  const data = useMemo(
    () => ({
      labels: BOLGE_DATA.map((b) => b.name),
      datasets: [
        {
          data: BOLGE_DATA.map((b) => b.value),
          backgroundColor: BOLGE_DATA.map((b) => b.color),
          borderWidth: BOLGE_DATA.map((b) => (b.id === activeBolgeId ? 5 : 2)),
          borderColor: '#fff',
          hoverOffset: 10,
        },
      ],
    }),
    [activeBolgeId],
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '68%',
      plugins: {
        legend: { display: false },
        tooltip: { enabled: false },
      },
      onHover: (event, elements) => {
        if (!elements?.length) return;
        const bolge = BOLGE_DATA[elements[0].index];
        onHover?.(bolge, elements[0].index, event);
      },
      onClick: (event, elements) => {
        if (!elements?.length) return;
        const bolge = BOLGE_DATA[elements[0].index];
        onClick?.(bolge, elements[0].index, event);
      },
    }),
    [onHover, onClick],
  );

  return (
    <div className="region-donut-wrap">
      <Doughnut data={data} options={options} />
      <div className="region-donut-center" aria-hidden="true">
        <span className="region-donut-name">{centerName}</span>
        <span className="region-donut-pct">{centerPct}</span>
      </div>
    </div>
  );
}

export default RegionDistributionDonut;
