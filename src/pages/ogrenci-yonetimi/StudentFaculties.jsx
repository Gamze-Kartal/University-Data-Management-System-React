import StudentKpiArticle from '../../components/cards/StudentKpiArticle';
import StudentGenderChart from '../../components/charts/StudentGenderChart';
import StudentFacultyGenderChart from '../../components/charts/StudentFacultyGenderChart';
import ClassStudentTable from '../../components/tables/ClassStudentTable';
import { sinifKpis } from '../../data/studentClassData';
import { overviewGenderKpis } from '../../data/studentFacultiesData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import '../../styles/student-dashboard-sections.css';
import './StudentModule.css';

/**
 * Fakülteler route’u:
 * - Kaynak HTML’de ayrı “fakulteler” paneli yok.
 * - Fakülteye göre cinsiyet (toplam paneli) + sınıf paneli (ARCHITECTURE’da ayrı route yok) burada.
 */
function StudentFaculties() {
  return (
    <div className="student-module">
      <section className="view-panel" data-panel="fakulteler">
        <section className="kpi-row">
          {overviewGenderKpis.map((item) => (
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

        <section className="charts">
          <StudentGenderChart />
          <StudentFacultyGenderChart />
        </section>
      </section>

      <section className="view-panel" data-panel="sinif" style={{ marginTop: 18 }}>
        <section className="kpi-row kpi-row--5" aria-label="Sınıf KPI kartları">
          {sinifKpis.map((item) => (
            <StudentKpiArticle
              key={item.id}
              dataKpi={item.id}
              label={item.label}
              value={item.value}
              icon={item.icon}
              iconText={item.iconText}
              iconTone={item.iconTone}
              sub={item.description}
            />
          ))}
        </section>
        <ClassStudentTable />
      </section>
    </div>
  );
}

export default StudentFaculties;
