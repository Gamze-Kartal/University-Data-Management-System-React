import { useState } from 'react';
import { Col, Container, Row } from 'reactstrap';
import StatCard from '../../components/cards/StatCard';
import MonthlySummary from '../../components/cards/MonthlySummary';
import FacultyStudentsChart from '../../components/charts/FacultyStudentsChart';
import StaffDistributionChart from '../../components/charts/StaffDistributionChart';
import EducationLevelChart from '../../components/charts/EducationLevelChart';
import {
  dashboardKpis,
  monthlySummary as monthlySummaryData,
} from '../../data/dashboardData';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './Dashboard.css';

function Dashboard() {
  const [kpis] = useState(dashboardKpis);
  const [summary] = useState(monthlySummaryData);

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
                className="dashboard-stats-col"
              >
                <StatCard
                  title={stat.title}
                  value={stat.value}
                  icon={stat.icon}
                  color={stat.color}
                  trend={stat.trend}
                  subtext={stat.subtext}
                />
              </Col>
            ))}
          </Row>
        </section>

        <section className="dashboard-page__summary">
          <MonthlySummary
            title={summary.title}
            subtitle={summary.subtitle}
            items={summary.items}
          />
        </section>

        <section
          className="dashboard-page__charts dashboard-page__charts--single"
          aria-label="Fakülte öğrenci grafiği"
        >
          <FacultyStudentsChart />
        </section>

        <section
          className="dashboard-page__charts dashboard-page__charts--grid"
          aria-label="Dağılım grafikleri"
        >
          <StaffDistributionChart />
          <EducationLevelChart />
        </section>
      </Container>
    </div>
  );
}

export default Dashboard;
