import { useMemo } from 'react';
import { ArcElement, Chart as ChartJS, Legend, Tooltip } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);
ChartJS.defaults.color = '#6b7280';
ChartJS.defaults.font.family = 'Helvetica, Arial, sans-serif';

function StudentGenderChart({ genderData = [] }) {
  const femaleRow = genderData.find((item) => item.gender === 'Kadın');
  const maleRow = genderData.find((item) => item.gender === 'Erkek');

  const female = femaleRow?.femaleStudentCount ?? 0;
  const male = maleRow?.maleStudentCount ?? 0;

  const data = useMemo(
    () => ({
      labels: ['Kadın', 'Erkek'],
      datasets: [
        {
          data: [female, male],
          backgroundColor: ['#7c72e8', '#3b82f6'],
          borderWidth: 0,
        },
      ],
    }),
    [female, male],
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '62%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { boxWidth: 12, padding: 14 },
        },
      },
    }),
    [],
  );

  return (
    <article className="card">
      <header className="card-head">
        <div>
          <h2>Cinsiyet Dağılımı</h2>
          <p>Aktif öğrenci kırılımı</p>
        </div>
      </header>

      <div className="chart-box chart-box--sm">
        <Doughnut data={data} options={options} />
      </div>
    </article>
  );
}

export default StudentGenderChart;