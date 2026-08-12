import { useCallback, useMemo, useState } from 'react';
import AcademicTitleChart from '../../components/charts/AcademicTitleChart';
import AcademicFacultyChart from '../../components/charts/AcademicFacultyChart';
import AcademicGenderChart from '../../components/charts/AcademicGenderChart';
import AcademicTrendChart from '../../components/charts/AcademicTrendChart';
import AcademicStaffProfileModal from '../../components/modals/AcademicStaffProfileModal';
import {
  academicStaffKpis,
  facultyData,
  facultyOptions,
  getFacultyDepts,
  getFacultyPersonnel,
  matchesServiceRange,
  normalizeTr,
  serviceFilterOptions,
  titleFilterOptions,
} from '../../data/academicStaffData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './AcademicStaff.css';

function AcademicStaff() {
  const [facultyKey, setFacultyKey] = useState('tumu');
  const [titleDraft, setTitleDraft] = useState('');
  const [deptDraft, setDeptDraft] = useState('');
  const [serviceDraft, setServiceDraft] = useState('');
  const [applied, setApplied] = useState({
    facultyKey: 'tumu',
    title: '',
    dept: '',
    service: '',
  });
  const [selectedPerson, setSelectedPerson] = useState(null);

  const deptOptions = useMemo(() => {
    const seen = new Set();
    const opts = [];
    getFacultyDepts(facultyKey).forEach((d) => {
      if (seen.has(d.name)) return;
      seen.add(d.name);
      opts.push(d.name);
    });
    return opts;
  }, [facultyKey]);

  const deptStats = useMemo(() => getFacultyDepts(facultyKey), [facultyKey]);

  const tableRows = useMemo(() => {
    return getFacultyPersonnel(applied.facultyKey).filter((p) => {
      const titleOk = !applied.title || p.title === applied.title;
      const deptOk =
        !applied.dept || normalizeTr(p.dept) === normalizeTr(applied.dept);
      const serviceOk = matchesServiceRange(p.years, applied.service);
      return titleOk && deptOk && serviceOk;
    });
  }, [applied]);

  const handleFacultyChange = useCallback((e) => {
    const next = e.target.value;
    setFacultyKey(next);
    setDeptDraft((prev) => {
      const depts = getFacultyDepts(next).map((d) => d.name);
      return depts.includes(prev) ? prev : '';
    });
  }, []);

  const handleApply = useCallback(() => {
    setApplied({
      facultyKey,
      title: titleDraft,
      dept: deptDraft,
      service: serviceDraft,
    });
  }, [facultyKey, titleDraft, deptDraft, serviceDraft]);

  const handleClear = useCallback(() => {
    setFacultyKey('tumu');
    setTitleDraft('');
    setDeptDraft('');
    setServiceDraft('');
    setApplied({
      facultyKey: 'tumu',
      title: '',
      dept: '',
      service: '',
    });
  }, []);

  const handleDeptCardClick = useCallback(
    (deptName, cardFacultyKey) => {
      const isSame =
        normalizeTr(applied.dept) === normalizeTr(deptName) &&
        (facultyKey === 'tumu' || facultyKey === cardFacultyKey);
      const nextDept = isSame ? '' : deptName;
      const nextFaculty = nextDept
        ? facultyKey === 'tumu'
          ? 'tumu'
          : cardFacultyKey || facultyKey
        : facultyKey;

      setDeptDraft(nextDept);
      setApplied({
        facultyKey: nextFaculty,
        title: titleDraft,
        dept: nextDept,
        service: serviceDraft,
      });
    },
    [applied.dept, facultyKey, serviceDraft, titleDraft],
  );

  const openProfile = useCallback((id, fac) => {
    const list = facultyData[fac]?.personnel;
    const person = list?.find((item) => item.id === id);
    if (person) setSelectedPerson({ ...person, facultyKey: fac });
  }, []);

  return (
    <div className="academic-staff">
      <section className="kpi-grid">
        {academicStaffKpis.map((kpi) => (
          <div className="kpi-card" key={kpi.id}>
            <div className="kpi-header">
              <span className="kpi-title">{kpi.title}</span>
              <div className={`kpi-icon ${kpi.iconClass}`}>
                <i className={kpi.icon} />
              </div>
            </div>
            <div className="kpi-body">
              <h3 className="kpi-value">{kpi.value}</h3>
              <div className="kpi-subtext">
                <span>{kpi.sub}</span>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="charts-row grid-2">
        <AcademicTitleChart />
        <AcademicFacultyChart />
      </section>

      <section className="charts-row grid-2">
        <AcademicGenderChart />
        <AcademicTrendChart />
      </section>

      <section className="section-card">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-network-wired icon-title" /> Bölümlere
              Göre Akademisyen Listesi
            </h2>
            <p>
              Fakülte seçerek ilgili bölümlerdeki akademisyen sayılarını ve
              kadroyu detaylı inceleyin.
            </p>
          </div>
        </div>

        <div className="interactive-filter filter-grid">
          <div className="filter-field">
            <label htmlFor="facultySelector">Fakülte Seçin</label>
            <select
              className="form-select"
              id="facultySelector"
              value={facultyKey}
              onChange={handleFacultyChange}
            >
              {facultyOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-field">
            <label htmlFor="titleFilter">Unvan</label>
            <select
              className="form-select"
              id="titleFilter"
              value={titleDraft}
              onChange={(e) => setTitleDraft(e.target.value)}
            >
              {titleFilterOptions.map((opt) => (
                <option key={opt.value || 'all-titles'} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-field">
            <label htmlFor="deptFilter">Bölüm / Uzmanlık</label>
            <select
              className="form-select"
              id="deptFilter"
              value={deptDraft}
              onChange={(e) => setDeptDraft(e.target.value)}
            >
              <option value="">Tüm bölümler</option>
              {deptOptions.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-field">
            <label htmlFor="serviceFilter">Hizmet Süresi</label>
            <select
              className="form-select"
              id="serviceFilter"
              value={serviceDraft}
              onChange={(e) => setServiceDraft(e.target.value)}
            >
              {serviceFilterOptions.map((opt) => (
                <option key={opt.value || 'all-service'} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            className="filter-apply-btn"
            onClick={handleApply}
          >
            Tamam
          </button>
          <button
            type="button"
            className="filter-clear-btn"
            onClick={handleClear}
          >
            Temizle
          </button>
        </div>

        <div className="dept-stat-grid">
          {deptStats.map((d) => {
            const isActive = normalizeTr(applied.dept) === normalizeTr(d.name);
            return (
              <button
                type="button"
                className={`dept-stat-card${isActive ? ' is-active' : ''}`}
                key={`${d.facultyKey}-${d.name}`}
                onClick={() => handleDeptCardClick(d.name, d.facultyKey)}
                aria-pressed={isActive}
              >
                <span className="name">{d.name}</span>
                <span className="count">{d.count}</span>
              </button>
            );
          })}
        </div>

        <div
          className="table-responsive personnel-table-scroll"
          style={{ marginTop: 24 }}
        >
          <table className="personnel-table">
            <thead>
              <tr>
                <th>Akademisyen</th>
                <th>Unvan</th>
                <th>Bölüm / Uzmanlık</th>
                <th>Hizmet Süresi</th>
                <th>İşlem</th>
              </tr>
            </thead>
            <tbody>
              {!tableRows.length ? (
                <tr>
                  <td colSpan={5} className="personnel-empty">
                    Arama kriterlerine uygun akademisyen bulunamadı.
                  </td>
                </tr>
              ) : (
                tableRows.map((p) => (
                  <tr key={`${p.facultyKey}-${p.id}`}>
                    <td>
                      <div className="person-cell">
                        <img
                          src={p.avatar}
                          alt={p.name}
                          className="person-avatar"
                        />
                        <div>
                          <span className="person-name">{p.name}</span>
                          <span className="person-email">{p.email}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`title-badge ${p.titleClass}`}>
                        {p.title}
                      </span>
                    </td>
                    <td>{p.dept}</td>
                    <td>{p.years}</td>
                    <td>
                      <button
                        type="button"
                        className="btn-view-profile"
                        onClick={() => openProfile(p.id, p.facultyKey)}
                      >
                        <i className="fa-solid fa-eye" aria-hidden="true" />{' '}
                        Profili Gör
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <AcademicStaffProfileModal
        person={selectedPerson}
        onClose={() => setSelectedPerson(null)}
      />
    </div>
  );
}

export default AcademicStaff;
