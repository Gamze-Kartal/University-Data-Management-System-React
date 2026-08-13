import { useEffect, useMemo, useState } from 'react';
import { Card, CardBody, Col, Container, Row } from 'reactstrap';
import StatCard from '../../components/cards/StatCard';
import MonthlySummary from '../../components/cards/MonthlySummary';
import FacultyStudentsChart from '../../components/charts/FacultyStudentsChart';
import StaffDistributionChart from '../../components/charts/StaffDistributionChart';
import EducationLevelChart from '../../components/charts/EducationLevelChart';
import {
  getDashboardSummary,
  getStudentsByFaculty,
  getPersonnelDistribution,
  getEducationLevelDistribution,
} from '../../services/dashboardApi';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './Dashboard.css';

function Dashboard() {
  const [summaryData, setSummaryData] = useState(null);
  const [facultyStudents, setFacultyStudents] = useState([]);
  const [personnelDistribution, setPersonnelDistribution] = useState([]);
  const [educationLevels, setEducationLevels] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [summary, faculties, personnel, education] = await Promise.all([
          getDashboardSummary(),
          getStudentsByFaculty(),
          getPersonnelDistribution(),
          getEducationLevelDistribution(),
        ]);

        setSummaryData(summary);
        setFacultyStudents(faculties ?? []);
        setPersonnelDistribution(personnel ?? []);
        setEducationLevels(education ?? []);

        console.log('Dashboard summary API cevabı:', summary);
        console.log('Fakülte öğrenci API cevabı:', faculties);
        console.log('Personel dağılım API cevabı:', personnel);
        console.log('Eğitim seviyesi API cevabı:', education);
      } catch (error) {
        console.error('Dashboard API hatası:', error);
      }
    };

    fetchDashboardData();
  }, []);

  const kpis = useMemo(
    () => [
      {
        id: 'students',
        title: 'Toplam Öğrenci',
        value: Number(summaryData?.totalStudentCount ?? 0).toLocaleString('tr-TR'),
        icon: 'fa-solid fa-user-graduate',
        color: 'primary',
        trend: summaryData?.studentChangeRateFromLastYear ?? '',
        subtext: 'Geçen yıla göre değişim',
      },
      {
        id: 'academic',
        title: 'Akademik Personel',
        value: Number(summaryData?.academicStaffCount ?? 0).toLocaleString('tr-TR'),
        icon: 'fa-solid fa-chalkboard-user',
        color: 'info',
        trend: summaryData?.academicStaffAddedStatus ?? '',
        subtext: 'Akademik kadro',
      },
      {
        id: 'personnel',
        title: 'Toplam Personel',
        value: Number(summaryData?.totalPersonnelCount ?? 0).toLocaleString('tr-TR'),
        icon: 'fa-solid fa-users',
        color: 'success',
        trend: '',
        subtext: 'Üniversite personeli',
      },
      {
        id: 'faculty',
        title: 'Fakülte',
        value: Number(summaryData?.totalFacultyCount ?? 0).toLocaleString('tr-TR'),
        icon: 'fa-solid fa-building-columns',
        color: 'warning',
        trend: '',
        subtext: summaryData?.facultyDetailDescription ?? '',
      },
      {
        id: 'department',
        title: 'Bölüm',
        value: Number(summaryData?.totalDepartmentCount ?? 0).toLocaleString('tr-TR'),
        icon: 'fa-solid fa-sitemap',
        color: 'danger',
        trend: '',
        subtext: 'Toplam bölüm sayısı',
      },
      {
        id: 'program',
        title: 'Program',
        value: Number(summaryData?.totalProgramCount ?? 0).toLocaleString('tr-TR'),
        icon: 'fa-solid fa-list-check',
        color: 'secondary',
        trend: '',
        subtext: 'Toplam program sayısı',
      },
    ],
    [summaryData],
  );

  const monthlySummary = useMemo(
    () => ({
      title: 'Yıllık Özet',
      subtitle: 'Bu yıla ait temel akademik göstergeler',
      items: [
        {
          label: 'Yeni Kayıt',
          value: Number(summaryData?.newRegistrationCountThisYear ?? 0).toLocaleString('tr-TR'),
        },
        {
          label: 'Mezun Öğrenci',
          value: Number(summaryData?.graduatingStudentCountThisYear ?? 0).toLocaleString('tr-TR'),
        },
        {
          label: 'Yayın',
          value: Number(summaryData?.publicationCountThisYear ?? 0).toLocaleString('tr-TR'),
        },
        {
          label: 'Araştırma Projesi',
          value: Number(summaryData?.researchProjectCountThisYear ?? 0).toLocaleString('tr-TR'),
        },
      ],
    }),
    [summaryData],
  );

  return (
    <div className="dashboard-page">
      <Container fluid className="dashboard-page__container px-0">
        <section className="dashboard-page__kpis" aria-label="Özet göstergeler">
          <Row className="dashboard-stats-row">
            {kpis.map((stat) => (
              <Col
                key={stat.id}
                xs="12"
                sm="6"
                lg="4"
                xl="3"
                className="dashboard-stats-col mb-4"
              >
                <Card className="shadow border-0 h-100 dashboard-stat-card">
                  <CardBody className="p-0">
                    <StatCard
                      title={stat.title}
                      value={stat.value}
                      icon={stat.icon}
                      color={stat.color}
                      trend={stat.trend}
                      subtext={stat.subtext}
                    />
                  </CardBody>
                </Card>
              </Col>
            ))}
          </Row>
        </section>

        <section className="dashboard-page__summary mb-4">
          <Card className="shadow border-0">
            <CardBody>
              <MonthlySummary
                title={monthlySummary.title}
                subtitle={monthlySummary.subtitle}
                items={monthlySummary.items}
              />
            </CardBody>
          </Card>
        </section>

        <section
          className="dashboard-page__charts mb-4"
          aria-label="Fakülte öğrenci grafiği"
        >
          <Card className="shadow border-0">
            <CardBody>
              <FacultyStudentsChart dataItems={facultyStudents} />
            </CardBody>
          </Card>
        </section>

        <Row className="dashboard-page__charts-row">
          <Col lg="6" className="mb-4">
            <Card className="shadow border-0 h-100">
              <CardBody>
                <StaffDistributionChart dataItems={personnelDistribution} />
              </CardBody>
            </Card>
          </Col>
          <Col lg="6" className="mb-4">
            <Card className="shadow border-0 h-100">
              <CardBody>
                <EducationLevelChart dataItems={educationLevels} />
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Dashboard;