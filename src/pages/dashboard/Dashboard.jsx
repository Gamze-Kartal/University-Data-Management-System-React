import { useState } from 'react';
import { Card, CardBody, Col, Container, Row } from 'reactstrap';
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
                title={summary.title}
                subtitle={summary.subtitle}
                items={summary.items}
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
              <FacultyStudentsChart />
            </CardBody>
          </Card>
        </section>

        <Row className="dashboard-page__charts-row">
          <Col lg="6" className="mb-4">
            <Card className="shadow border-0 h-100">
              <CardBody>
                <StaffDistributionChart />
              </CardBody>
            </Card>
          </Col>
          <Col lg="6" className="mb-4">
            <Card className="shadow border-0 h-100">
              <CardBody>
                <EducationLevelChart />
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Dashboard;
