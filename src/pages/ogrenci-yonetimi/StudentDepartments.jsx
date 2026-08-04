import { useMemo, useState } from 'react';
import StudentKpiArticle from '../../components/cards/StudentKpiArticle';
import ProgramDonutCard from '../../components/charts/ProgramDonutCard';
import ProgramStudentTable from '../../components/tables/ProgramStudentTable';
import {
  levelFilterOptions,
  levelKpis,
  levelTableTitles,
  programDataByLevel,
} from '../../data/studentDepartmentsData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import '../../styles/student-dashboard-sections.css';
import './StudentModule.css';

function StudentDepartments() {
  const [level, setLevel] = useState('lisans');

  const kpis = useMemo(() => levelKpis[level] || [], [level]);
  const tableData = useMemo(() => programDataByLevel[level] || [], [level]);
  const tableTitle = levelTableTitles[level];

  return (
    <div className="student-module">
      <section className="view-panel" data-panel="egitim">
        <div className="level-filter-bar" role="tablist" aria-label="Öğrenim Düzeyi">
          {levelFilterOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`level-filter-btn${level === opt.id ? ' is-active' : ''}`}
              data-level={opt.id}
              onClick={() => setLevel(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <section className="level-view is-visible" data-level={level}>
          <section className="kpi-row kpi-row--4">
            {kpis.map((item) => (
              <StudentKpiArticle
                key={item.id}
                label={item.label}
                value={item.value}
                icon={item.icon}
                iconTone={item.iconTone}
                sub={item.sub}
              />
            ))}
          </section>

          <ProgramStudentTable title={tableTitle} data={tableData} />
          <ProgramDonutCard data={tableData} />
        </section>
      </section>
    </div>
  );
}

export default StudentDepartments;
