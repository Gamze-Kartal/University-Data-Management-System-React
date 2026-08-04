import { useMemo, useState } from 'react';
import StudentEducationLevelChart from '../../components/charts/StudentEducationLevelChart';
import StudentTrendChart from '../../components/charts/StudentTrendChart';
import StudentGenderChart from '../../components/charts/StudentGenderChart';
import StudentFacultyGenderChart from '../../components/charts/StudentFacultyGenderChart';
import {
  overviewGenderKpis,
  overviewMetricKpis,
  overviewPrimaryKpis,
} from '../../data/studentOverviewData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './StudentOverview.css';

/**
 * Kaynak HTML'deki .kpi article yapısının birebir karşılığı.
 */
function KpiArticle({ label, value, valueSuffix, icon, iconTone, sub }) {
  return (
    <article className="kpi">
      <div className="kpi-top">
        <p className="kpi-label">{label}</p>
        <span className={`kpi-icon kpi-icon--${iconTone}`}>
          <i className={icon} />
        </span>
      </div>
      <p className="kpi-value">
        {value}
        {valueSuffix ? <small> {valueSuffix}</small> : null}
      </p>
      <p className="kpi-sub">{sub}</p>
    </article>
  );
}

/**
 * Genel Bakış — kaynak ogrenci-yonetimi.html → data-panel="toplam"
 * Diğer paneller (egitim / dagilim / uluslararasi / sinif) bu route'ta yok.
 */
function StudentOverview() {
  const [primaryKpis] = useState(overviewPrimaryKpis);
  const [metricKpis] = useState(overviewMetricKpis);
  const [genderKpis] = useState(overviewGenderKpis);

  const primaryRow = useMemo(() => primaryKpis, [primaryKpis]);
  const metricRow = useMemo(() => metricKpis, [metricKpis]);
  const genderRow = useMemo(() => genderKpis, [genderKpis]);

  return (
    <div className="student-overview">
      <section className="view-panel is-visible" data-panel="toplam">
        <section className="kpi-row">
          {primaryRow.map((item) => (
            <KpiArticle
              key={item.id}
              label={item.label}
              value={item.value}
              icon={item.icon}
              iconTone={item.iconTone}
              sub={item.sub}
            />
          ))}
        </section>

        <section className="metric-row">
          {metricRow.map((item) => (
            <KpiArticle
              key={item.id}
              label={item.label}
              value={item.value}
              valueSuffix={item.valueSuffix}
              icon={item.icon}
              iconTone={item.iconTone}
              sub={item.sub}
            />
          ))}
        </section>

        <section className="charts">
          <StudentEducationLevelChart />
          <StudentTrendChart />
        </section>

        <section className="kpi-row">
          {genderRow.map((item) => (
            <KpiArticle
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
    </div>
  );
}

export default StudentOverview;
