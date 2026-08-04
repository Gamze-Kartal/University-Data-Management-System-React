import { useMemo, useState } from 'react';
import {
  ArcElement,
  Chart as ChartJS,
  Tooltip,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { toDeptChartData } from '../../data/studentDepartmentsData';

ChartJS.register(ArcElement, Tooltip);
ChartJS.defaults.color = '#6b7280';
ChartJS.defaults.font.family = 'Helvetica, Arial, sans-serif';

function pct(value, total) {
  return ((value / total) * 100).toFixed(2);
}

function ProgramDonutCard({ data }) {
  const items = useMemo(() => toDeptChartData(data), [data]);
  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.value, 0),
    [items],
  );

  const [center, setCenter] = useState({
    mode: 'total',
    name: 'Toplam',
    value: null,
    percent: null,
  });

  const chartData = useMemo(
    () => ({
      labels: items.map((item) => item.name),
      datasets: [
        {
          data: items.map((item) => item.value),
          backgroundColor: items.map((item) => item.color),
          borderWidth: 0,
          hoverOffset: 6,
        },
      ],
    }),
    [items],
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '68%',
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label(ctx) {
              const value = ctx.parsed || 0;
              return `${ctx.label}: %${pct(value, total)} (${Number(value).toLocaleString('tr-TR')})`;
            },
          },
        },
      },
      onHover(event, elements) {
        if (elements?.length) {
          const idx = elements[0].index;
          setCenter({
            mode: 'slice',
            name: items[idx].name,
            value: items[idx].value,
            percent: pct(items[idx].value, total),
          });
        }
      },
    }),
    [items, total],
  );

  return (
    <div className="prog-donut-card card">
      <div className="prog-donut-title">Bölümlere Göre Öğrenci Dağılımı</div>
      <div className="prog-donut-layout">
        <div
          className="prog-donut-chart-wrap"
          onMouseLeave={() =>
            setCenter({ mode: 'total', name: 'Toplam', value: null, percent: null })
          }
        >
          <Doughnut data={chartData} options={options} />
          <div className="prog-donut-center">
            {center.mode === 'total' ? (
              <>
                <span className="prog-donut-center-label">Toplam</span>
                <span className="prog-donut-center-value">
                  {Number(total).toLocaleString('tr-TR')}
                </span>
                <span className="prog-donut-center-sub">öğrenci</span>
              </>
            ) : (
              <>
                <span className="prog-donut-center-label">{center.name}</span>
                <span className="prog-donut-center-value">{center.percent}%</span>
                <span className="prog-donut-center-sub">pay</span>
              </>
            )}
          </div>
        </div>
        <div className="prog-donut-legend">
          {items.map((item) => (
            <div className="prog-donut-legend-item" key={item.name}>
              <span className="leg-dot" style={{ background: item.color }} />
              <div className="leg-text">
                <span className="leg-name">{item.name}</span>
                <span className="leg-meta">
                  <strong>{Number(item.value).toLocaleString('tr-TR')}</strong>
                  {` (%${pct(item.value, total)})`}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProgramDonutCard;
