import { useEffect, useMemo, useState } from 'react';
import StudentKpiArticle from '../../components/cards/StudentKpiArticle';
import StudentGenderChart from '../../components/charts/StudentGenderChart';
import StudentFacultyGenderChart from '../../components/charts/StudentFacultyGenderChart';
import ClassStudentTable from '../../components/tables/ClassStudentTable';
import {
  getClassSummary,
  getClassTable,
  getClassGender,
  getClassFacultyGender,
} from '../../services/classApi';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import '../../styles/student-dashboard-sections.css';
import './StudentModule.css';

const CLASS_CARD_META = [
  { iconTone: 'indigo', iconText: '1', description: 'Sınıf bazlı öğrenci sayısı' },
  { iconTone: 'cyan', iconText: '2', description: 'Sınıf bazlı öğrenci sayısı' },
  { iconTone: 'emerald', iconText: '3', description: 'Sınıf bazlı öğrenci sayısı' },
  { iconTone: 'coral', iconText: '4', description: 'Sınıf bazlı öğrenci sayısı' },
  { iconTone: 'amber', iconText: '5', description: 'Sınıf bazlı öğrenci sayısı' },
];

function StudentFaculties() {
  const [classSummary, setClassSummary] = useState([]);
  const [classTable, setClassTable] = useState([]);
  const [genderData, setGenderData] = useState([]);
  const [facultyGenderData, setFacultyGenderData] = useState([]);

  useEffect(() => {
    const fetchClassData = async () => {
      try {
        const [summaryData, tableData, genderResponse, facultyResponse] =
          await Promise.all([
            getClassSummary(),
            getClassTable(),
            getClassGender(),
            getClassFacultyGender(),
          ]);

        setClassSummary(summaryData ?? []);
        setClassTable(tableData?.distributionByClass ?? []);
        setGenderData(genderResponse ?? []);
        setFacultyGenderData(facultyResponse ?? []);

        console.log('Sınıf özeti API cevabı:', summaryData);
        console.log('Sınıf tablosu API cevabı:', tableData);
        console.log('Cinsiyet API cevabı:', genderResponse);
        console.log('Fakülte cinsiyet API cevabı:', facultyResponse);
      } catch (error) {
        console.error('Sınıf ve öğrenci dağılımı API hatası:', error);
      }
    };

    fetchClassData();
  }, []);

  const genderKpis = useMemo(() => {
    const femaleRow = genderData.find((item) => item.gender === 'Kadın');
    const maleRow = genderData.find((item) => item.gender === 'Erkek');

    const female = femaleRow?.femaleStudentCount ?? 0;
    const male = maleRow?.maleStudentCount ?? 0;
    const total = female + male;

    return [
      {
        id: 'female',
        label: 'Kadın',
        value: female.toLocaleString('tr-TR'),
        icon: 'fa-solid fa-venus',
        iconTone: 'indigo',
        sub: total ? `%${((female / total) * 100).toFixed(1)} aktif öğrenci` : '%0 aktif öğrenci',
      },
      {
        id: 'male',
        label: 'Erkek',
        value: male.toLocaleString('tr-TR'),
        icon: 'fa-solid fa-mars',
        iconTone: 'cyan',
        sub: total ? `%${((male / total) * 100).toFixed(1)} aktif öğrenci` : '%0 aktif öğrenci',
      },
    ];
  }, [genderData]);

  const classKpis = useMemo(
    () =>
      classSummary.map((item, index) => {
        const meta = CLASS_CARD_META[index] ?? CLASS_CARD_META[0];

        return {
          id: `class-${index}-${item.className}`,
          label: item.className,
          value: Number(item.studentCount ?? 0).toLocaleString('tr-TR'),
          iconText: meta.iconText,
          iconTone: meta.iconTone,
          description: meta.description,
        };
      }),
    [classSummary],
  );

  return (
    <div className="student-module">
      <section className="view-panel" data-panel="fakulteler">
        <section className="kpi-row">
          {genderKpis.map((item) => (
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
          <StudentGenderChart genderData={genderData} />
          <StudentFacultyGenderChart facultyData={facultyGenderData} />
        </section>
      </section>

      <section className="view-panel" data-panel="sinif" style={{ marginTop: 18 }}>
        <section className="kpi-row kpi-row--5" aria-label="Sınıf KPI kartları">
          {classKpis.map((item) => (
            <StudentKpiArticle
              key={item.id}
              dataKpi={item.id}
              label={item.label}
              value={item.value}
              iconText={item.iconText}
              iconTone={item.iconTone}
              sub={item.description}
            />
          ))}
        </section>

        <ClassStudentTable tableData={classTable} />
      </section>
    </div>
  );
}

export default StudentFaculties;